(function(){
  var C=CLIENTE,D=document,$=function(s,e){return(e||D).querySelector(s)},$$=function(s,e){return[].slice.call((e||D).querySelectorAll(s))};
  var calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function zap(m){return 'https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(m)}
  $$('[data-zap]').forEach(function(a){a.href=zap(a.dataset.zap);a.target='_blank';a.rel='noopener'});
  $$('[data-link]').forEach(function(a){a.href=C[a.dataset.link];a.target='_blank';a.rel='noopener'});
  $$('[data-campo]').forEach(function(e){if(C[e.dataset.campo])e.textContent=C[e.dataset.campo]});
  $$('[data-horarios]').forEach(function(t){t.innerHTML='';C.horarios.forEach(function(h){var r=t.insertRow();r.insertCell().textContent=h[0];r.insertCell().textContent=h[1]})});

  // hifens opcionais, para o texto justificado não abrir buracos
  var V='aeiouáéíóúâêôãõà',re=new RegExp('(['+V+'][nrslm]?)(?=(?:[bcdfgpt][rl]|[cln]h|[bcçdfgjlmnpqrstvxz])['+V+'])','gi');
  $$('.s p,.s dd').forEach(function(p){(function anda(n){[].slice.call(n.childNodes).forEach(function(k){
    if(k.nodeType===3)k.textContent=k.textContent.replace(/[a-zà-ú]{6,}/gi,function(w){return /^[A-ZÀ-Ú]/.test(w)?w:w.replace(re,function(m,a,i){return i+m.length<3||i+m.length>w.length-3?m:m+'\u00AD'})});
    else if(k.nodeType===1&&!k.dataset.campo&&!k.closest('table'))anda(k)})})(p)});

  // ajuste fino das linhas justificadas: procura o espaçamento que deixa as palavras mais juntas
  function maior(p){var w=D.createTreeWalker(p,4),n,m=0,r=D.createRange();while(n=w.nextNode())for(var i=n.data.indexOf(' ');i>-1;i=n.data.indexOf(' ',i+1)){r.setStart(n,i);r.setEnd(n,i+1);m=Math.max(m,r.getBoundingClientRect().width)}return m}
  function ajusta(){$$('main .s p').forEach(function(p){p.style.letterSpacing=p.style.textAlign='';if(getComputedStyle(p).textAlign!=='justify')return;
    var b=0,m=maior(p);if(m>9)[-.15,.15,-.3,.3,-.42,.45].forEach(function(l){p.style.letterSpacing=l+'px';var x=maior(p);if(x<m-.5){m=x;b=l}});p.style.letterSpacing=b?b+'px':'';if(m>14)p.style.textAlign='left'})}
  var larg=0;function refaz(){if(innerWidth!==larg){larg=innerWidth;ajusta()}}
  (D.fonts&&D.fonts.ready?D.fonts.ready:Promise.resolve()).then(refaz);addEventListener('resize',function(){clearTimeout(refaz.t);refaz.t=setTimeout(refaz,200)});

  $$('details').forEach(function(d){d.addEventListener('toggle',ajusta)});

  // entradas ao rolar
  var alvo=$$('.ap,.estante');
  if('IntersectionObserver' in window&&!calmo){
    var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.add('v');o.unobserve(e.target);if(e.target.querySelector('[data-num]'))conta(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    alvo.forEach(function(e){o.observe(e)});
  }else alvo.forEach(function(e){e.classList.add('v')});
  function conta(e){$$('[data-num]',e).forEach(function(b){var f=+b.dataset.num,t0=performance.now(),p=b.dataset.pre||'';(function q(t){var k=Math.min(1,Math.max(0,(t-t0)/1300));b.textContent=p+Math.round(f*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(q)})(t0)})}

  // vídeos: tocam quando aparecem; o toque também inicia, se o aparelho bloquear
  var vs=$$('video');function toca(v){v.muted=true;var p=v.play();if(p)p.catch(function(){})}
  if('IntersectionObserver' in window){var ov=new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?toca(e.target):e.target.pause()})},{threshold:.15});vs.forEach(function(v){ov.observe(v)})}else vs.forEach(toca);
  ['touchstart','click'].forEach(function(ev){D.addEventListener(ev,function(){vs.forEach(function(v){var r=v.getBoundingClientRect();if(v.paused&&r.bottom>0&&r.top<innerHeight)toca(v)})},{passive:true})});

  // antes e depois
  $$('.caso').forEach(function(c){var k=$('.comp',c),i=$('input',c),mexeu=0;
    function pos(v){i.value=v;k.style.setProperty('--x',v+'%')}
    i.addEventListener('input',function(){mexeu=1;k.style.setProperty('--x',i.value+'%')});
    $$('.ang button',c).forEach(function(b){b.onclick=function(){$$('.ang button',c).forEach(function(x){x.classList.toggle('on',x===b)});
      var n='../img/'+c.dataset.caso+'-'+b.dataset.a;$('.a',k).src=n+'-antes.jpg';$('.d',k).src=n+'-depois.jpg'}});
    if(calmo||!('IntersectionObserver' in window))return;
    var ob=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;ob.disconnect();var t0=performance.now();(function f(t){if(mexeu)return;var q=Math.max(0,(t-t0-500)/2600);if(q>=1)return pos(50);pos(50+34*Math.sin(q*Math.PI*2)*(1-q*.4));requestAnimationFrame(f)})(t0)},{threshold:.5});ob.observe(k)});

  // estante: cada nicho aceso entra na mensagem
  var es=$('.escolha');if(es){var btn=$('#levar'),tx=$('.escolhido');es.addEventListener('click',function(e){var n=e.target.closest('.nicho');if(!n)return;
    var on=n.getAttribute('aria-pressed')!=='true';n.setAttribute('aria-pressed',on);
    var s=$$('.nicho[aria-pressed=true]',es).map(function(x){return x.dataset.op}),dv=s.indexOf('Ainda não sei')>-1,l=s.filter(function(x){return x!=='Ainda não sei'});
    var j=l.length>1?l.slice(0,-1).join(', ')+' e '+l[l.length-1]:l[0]||'';
    tx.textContent=!s.length?'Toque em um nicho para acender.':'Sua escolha: '+(j||'uma avaliação')+(dv&&j?', com avaliação':'')+'.';
    btn.href=zap(!s.length?btn.dataset.zap:'Olá! Vim pelo site e gostaria de agendar uma consulta com a Dra. Gabriella Azeredo.'+(j?' Tenho interesse em: '+j+'.':'')+(dv?' Ainda não sei qual procedimento é o ideal para mim.':''))})}

  $('.topo').onclick=function(){scrollTo({top:0,behavior:calmo?'auto':'smooth'})};
  function rola(){D.body.classList.toggle('desceu',scrollY>260)}addEventListener('scroll',rola,{passive:true});rola();
})();
