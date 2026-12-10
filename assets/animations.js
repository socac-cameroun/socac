/* SOCAC — Pack Animations v1.0
   Fade-up, stagger, typewriter, zoom-in — sans librairie externe */
(function(){
  'use strict';

  /* Respecter la préférence système "réduire les animations" */
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduced) return;

  /* ── 1. FADE SLIDE UP ─────────────────────────────────────────────── */
  const fadeCSS = `
.socac-fade{opacity:0;transform:translateY(36px);transition:opacity .65s cubic-bezier(.22,.61,.36,1),transform .65s cubic-bezier(.22,.61,.36,1);}
.socac-fade.visible{opacity:1;transform:translateY(0);}
.socac-zoom{opacity:0;transform:scale(.82);transition:opacity .55s cubic-bezier(.22,.61,.36,1),transform .55s cubic-bezier(.22,.61,.36,1);}
.socac-zoom.visible{opacity:1;transform:scale(1);}
.socac-slide-left{opacity:0;transform:translateX(-40px);transition:opacity .65s cubic-bezier(.22,.61,.36,1),transform .65s cubic-bezier(.22,.61,.36,1);}
.socac-slide-left.visible{opacity:1;transform:translateX(0);}
.socac-slide-right{opacity:0;transform:translateX(40px);transition:opacity .65s cubic-bezier(.22,.61,.36,1),transform .65s cubic-bezier(.22,.61,.36,1);}
.socac-slide-right.visible{opacity:1;transform:translateX(0);}
.socac-stagger-1{transition-delay:.08s!important;}
.socac-stagger-2{transition-delay:.18s!important;}
.socac-stagger-3{transition-delay:.28s!important;}
.socac-stagger-4{transition-delay:.38s!important;}
.socac-stagger-5{transition-delay:.48s!important;}
.socac-stagger-6{transition-delay:.58s!important;}
.socac-stagger-7{transition-delay:.68s!important;}
`;
  const style = document.createElement('style');
  style.textContent = fadeCSS;
  document.head.appendChild(style);

  /* ── 2. APPLIQUER LES CLASSES ─────────────────────────────────────── */
  function tag(sel, cls){ document.querySelectorAll(sel).forEach(function(el){ el.classList.add(cls); }); }
  function tagStagger(sel, baseCls){
    document.querySelectorAll(sel).forEach(function(el, i){
      el.classList.add(baseCls);
      var n = (i % 7) + 1;
      el.classList.add('socac-stagger-'+n);
    });
  }

  /* Sections principales */
  tag('.section-header', 'socac-fade');
  tag('.hero-text-content', 'socac-slide-left');

  /* Cards filières */
  tagStagger('.activity-card', 'socac-fade');

  /* Cards équipe */
  tagStagger('.team-card', 'socac-zoom');

  /* Modules des pages filières */
  tagStagger('.module-card', 'socac-fade');
  tagStagger('.premium-card', 'socac-fade');
  tagStagger('.submodule-card', 'socac-fade');

  /* Sections À propos */
  tag('.about-card', 'socac-slide-left');
  tag('.mission-card', 'socac-zoom');
  tag('.value-card', 'socac-zoom');

  /* Section IFMS */
  tag('.ifms-card', 'socac-slide-right');
  tag('.ifms-feature', 'socac-fade');

  /* Produits catalogue */
  tagStagger('.product-card', 'socac-fade');

  /* Sections générales */
  tag('.cta-panel', 'socac-fade');
  tag('.note-box', 'socac-fade');
  tag('.contact-card', 'socac-fade');
  tag('.phyto-domain', 'socac-fade');
  tagStagger('.phyto-item', 'socac-zoom');
  tag('.benefit-card', 'socac-zoom');
  tagStagger('.check-list li', 'socac-slide-left');

  /* Icônes filières — zoom */
  tag('.activity-icon', 'socac-zoom');

  /* Titres h2 des sections */
  document.querySelectorAll('.section h2, .section-header h2').forEach(function(el){
    if(!el.closest('.section-header')) el.classList.add('socac-fade');
  });

  /* ── 3. INTERSECTION OBSERVER ─────────────────────────────────────── */
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.socac-fade,.socac-zoom,.socac-slide-left,.socac-slide-right').forEach(function(el){
    io.observe(el);
  });

  /* ── 4. TYPEWRITER sur le slogan hero ─────────────────────────────── */
  var heroH1 = document.querySelector('.hero-section h1, .hero h1, [class*="hero"] h1');
  if(heroH1 && heroH1.textContent.trim().length > 5){
    var fullText = heroH1.innerHTML;
    var textContent = heroH1.textContent.trim();
    /* Only typewriter on index pages */
    if(document.querySelector('.hero-buttons, .hero-section')){
      heroH1.style.overflow = 'hidden';
      heroH1.style.whiteSpace = 'nowrap';
      heroH1.textContent = '';
      heroH1.style.borderRight = '3px solid #F08A1E';
      heroH1.style.display = 'inline-block';
      heroH1.style.width = '0';
      heroH1.style.transition = 'none';
      var i = 0;
      var speed = Math.max(30, Math.min(70, 2200 / textContent.length));
      function typeNext(){
        if(i <= textContent.length){
          heroH1.textContent = textContent.slice(0, i);
          heroH1.style.width = 'auto';
          i++;
          setTimeout(typeNext, speed);
        } else {
          /* Blink then remove cursor */
          setTimeout(function(){ heroH1.style.borderRight = 'none'; }, 1200);
        }
      }
      setTimeout(typeNext, 600);
    }
  }

  /* ── 5. HOVER LIFT sur les cards ──────────────────────────────────── */
  var hoverCSS = `
.activity-card,.team-card,.module-card,.premium-card,.phyto-domain{
  transition: transform .22s ease, box-shadow .22s ease, opacity .65s cubic-bezier(.22,.61,.36,1), translate .65s cubic-bezier(.22,.61,.36,1) !important;
}
.activity-card:hover,.team-card:hover,.premium-card:hover{
  transform: translateY(-6px) !important;
  box-shadow: 0 16px 40px rgba(45,90,39,0.18) !important;
}
.module-card:hover,.phyto-domain:hover{
  transform: translateY(-3px) !important;
  box-shadow: 0 10px 28px rgba(45,90,39,0.12) !important;
}
`;
  var hoverStyle = document.createElement('style');
  hoverStyle.textContent = hoverCSS;
  document.head.appendChild(hoverStyle);

  /* ── 6. PARALLAX LÉGER sur le hero ───────────────────────────────── */
  var heroBg = document.querySelector('.hero-section, .hero');
  if(heroBg){
    window.addEventListener('scroll', function(){
      var scrolled = window.pageYOffset;
      if(scrolled < window.innerHeight){
        heroBg.style.backgroundPositionY = (scrolled * 0.3) + 'px';
      }
    }, { passive: true });
  }

})();
