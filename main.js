'use strict';

/**
 * Ce script gère toutes les fonctionnalités interactives du site portfolio.
 * - Menu de navigation mobile
 * - Thème Sombre/Clair avec sauvegarde
 * - Comportement du header au scroll
 * - Animations au scroll (reveal)
 * - Animation des barres de compétences
 * - Filtrage du portfolio
 * - Suivi du lien actif dans la navigation
 */
document.addEventListener('DOMContentLoaded', () => {

    /*==================== MENU MOBILE ====================*/
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.querySelectorAll('.nav__link');

    // Fonction pour afficher le menu
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('show-menu');
        });
    }

    // Fonction pour cacher le menu après un clic sur un lien (en mobile)
    const linkAction = () => {
        navMenu.classList.remove('show-menu');
    };
    navLinks.forEach(n => n.addEventListener('click', linkAction));


    /*==================== THÈME SOMBRE/CLAIR ====================*/
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const body = document.body;
    const isDarkMode = localStorage.getItem('theme') === 'dark';

    // Appliquer le thème sauvegardé au chargement
    if (localStorage.getItem('theme') === 'light') {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
    } else {
        body.classList.add('dark-mode');
    }

    darkModeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        body.classList.toggle('dark-mode');
        
        // Sauvegarder le choix de l'utilisateur
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });

    /*==================== HEADER AU SCROLL ====================*/
    const header = document.querySelector('.header');
    const scrollHeader = () => {
        if (window.scrollY >= 50) {
            header.classList.add('scroll-header');
        } else {
            header.classList.remove('scroll-header');
        }
    };
    window.addEventListener('scroll', scrollHeader);

    /*==================== ANIMATIONS AU SCROLL (REVEAL) ====================*/
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Pour que l'animation ne se joue qu'une fois
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    /*==================== BARRES DE COMPÉTENCES ====================*/
    const skillsSection = document.getElementById('skills-section');
    const skillsData = [
        { name: 'Python (Pandas, Numpy)', percentage: 85 },
        { name: 'SQL', percentage: 80 },
        { name: 'Tableau / Power BI', percentage: 70 },
        { name: 'Excel', percentage: 90 },
        { name: 'Statistiques', percentage: 75 },
    ];

    // Générer le HTML pour les barres de compétences
    skillsSection.innerHTML = skillsData.map(skill => `
        <div class="skill">
            <div class="skill__header">
                <span class="skill__name">${skill.name}</span>
                <span class="skill__percentage-label">${skill.percentage}%</span>
            </div>
            <div class="skill__bar">
                <div class="skill__percentage" data-progress="${skill.percentage}"></div>
            </div>
        </div>
    `).join('');

    const skillBars = document.querySelectorAll('.skill__percentage');
    const skillsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillBars.forEach(bar => {
                    const progress = bar.getAttribute('data-progress');
                    bar.style.width = `${progress}%`;
                });
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });

    if (skillsSection) {
        skillsObserver.observe(skillsSection);
    }

    /*==================== FILTRAGE PORTFOLIO ====================*/
    const filterBtns = document.querySelectorAll('.portfolio__filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio__item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Gérer la classe active
            filterBtns.forEach(b => b.classList.remove('active-filter'));
            btn.classList.add('active-filter');

            const filterValue = btn.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                if (filterValue === 'all' || filterValue === itemCategory) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
    
    /*=============== LIEN ACTIF AU SCROLL ===============*/
    const sections = document.querySelectorAll('section[id]');
    
    const scrollActive = () => {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 58; // 58px offset for header
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector('.nav__menu a[href*=' + sectionId + ']');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active-link');
            } else {
                navLink.classList.remove('active-link');
            }
        });
    };
    window.addEventListener('scroll', scrollActive);
});