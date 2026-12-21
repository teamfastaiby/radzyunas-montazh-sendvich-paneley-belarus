(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)},
      $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  var bg=$('.bg'), nav=$('.nav');
  if(bg&&nav){bg.addEventListener('click',function(){nav.classList.toggle('mopen')});}
  $$('.nav a').forEach(function(a){a.addEventListener('click',function(){nav&&nav.classList.remove('mopen')});});

  var io=null;
  if('IntersectionObserver' in window){
    io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.08,rootMargin:'0px 0px -30px 0px'});
  }
  function rev(){$$('.rv').forEach(function(el){if(io){io.observe(el)}else{el.classList.add('in')}});}

  function acc(){
    $$('.faq__q').forEach(function(b){
      b.addEventListener('click',function(){
        var item=b.closest('.faq__i'),panel=$('.faq__a',item),open=item.classList.contains('on');
        $$('.faq__i').forEach(function(o){o.classList.remove('on');var pp=$('.faq__a',o);if(pp)pp.style.maxHeight='0px';});
        if(!open){item.classList.add('on');panel.style.maxHeight=(panel.scrollHeight+40)+'px';}
      });
    });
  }

  var LAY={
    h:{badge:"горизонтальная раскладка",t:"Горизонтальная раскладка",
       d:"Панели ставятся длинной стороной вдоль стены: горизонтальные швы идут по всей длине фасада. Часто выбирают для длинных стен складов и ангаров.",
       s:[["Панель","длинной стороной вдоль стены"],["Швы","горизонтальные, по длине фасада"],["Монтаж","ярус за ярусом, снизу вверх"],["Доборка","углы, нащельники, отливы"]]},
    v:{badge:"вертикальная раскладка",t:"Вертикальная раскладка",
       d:"Панели ставятся на торец: вертикальные швы делят фасад на равные полосы. Такой рисунок любят на торцах зданий, у входов и там, где важна геометрия фасада.",
       s:[["Панель","на торец, вертикально"],["Швы","вертикальные, равными полосами"],["Монтаж","от угла здания, по порядку"],["Доборка","углы, нащельники, наличники"]]}
  };
  function layoutToggle(){
    var box=$('#layout'); if(!box) return;
    var panels=$('.wall__panels',box), badge=$('.wall__badge',box), t=$('#layT'), d=$('#layD'), spec=$('#laySpec');
    function show(k){
      var it=LAY[k]; if(!it) return;
      panels.className='wall__panels '+k;
      panels.innerHTML=new Array(k==='h'?4:6+1).join('<i></i>');
      badge.textContent=it.badge; t.textContent=it.t; d.textContent=it.d;
      spec.innerHTML=it.s.map(function(r){return '<li><b>'+r[0]+'</b><span>'+r[1]+'</span></li>';}).join('');
      $$('.tabs button',box).forEach(function(b){b.classList.toggle('on',b.getAttribute('data-k')===k);});
    }
    $$('.tabs button',box).forEach(function(b){b.addEventListener('click',function(){show(b.getAttribute('data-k'));});});
    show('h');
  }

  function init(){rev();acc();layoutToggle();}
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init);}else{init();}
})();
