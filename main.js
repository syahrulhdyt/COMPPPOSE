(function(){
  var d=document;
  function init(){
    d.body.classList.add('loaded');
    // scroll reveal
    var els=d.querySelectorAll('.rv,.rvi');
    if('IntersectionObserver' in window){
      var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.1,rootMargin:'0px 0px -5% 0px'});
      els.forEach(function(el){io.observe(el);});
    }else{els.forEach(function(el){el.classList.add('in');});}
    // overlay menu
    var menu=d.getElementById('menu'),open=d.querySelector('.menu-toggle'),close=d.querySelector('.menu-close');
    function setMenu(s){if(!menu)return;menu.classList.toggle('open',s);open.setAttribute('aria-expanded',s);d.body.style.overflow=s?'hidden':'';}
    if(open)open.addEventListener('click',function(){setMenu(true);});
    if(close)close.addEventListener('click',function(){setMenu(false);});
    d.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false);});
    // image carousel (Swiper)
    if(window.Swiper&&d.querySelector('.swiper')){
      new Swiper('.swiper',{slidesPerView:'auto',spaceBetween:12,freeMode:true,grabCursor:true,mousewheel:{forceToAxis:true}});
    }
    // links: close menu on in-page anchors, fade between pages
    d.querySelectorAll('a[href]').forEach(function(a){
      var h=a.getAttribute('href');
      if(!h||/^(https?:|mailto:|tel:)/.test(h)||a.target)return;
      a.addEventListener('click',function(e){
        if(e.metaKey||e.ctrlKey||e.shiftKey)return;
        if(h.charAt(0)==='#'){setMenu(false);return;}
        e.preventDefault();
        d.body.classList.add('leaving');
        setTimeout(function(){location.href=a.href;},350);
      });
    });
  }
  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',init);else init();
  addEventListener('pageshow',function(e){if(e.persisted)d.body.classList.remove('leaving');});
})();

(function(){const landing=document.querySelector('.landing');if(!landing)return;landing.querySelectorAll('[data-preview]').forEach(a=>{const show=()=>landing.dataset.active=a.dataset.preview;const hide=()=>delete landing.dataset.active;a.addEventListener('pointerenter',show);a.addEventListener('pointerleave',hide);a.addEventListener('focus',show);a.addEventListener('blur',hide);});})();
