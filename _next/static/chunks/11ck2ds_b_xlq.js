(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,33920,e=>{e.q("./_next/static/media/apple-messages.0e.3-qq6gg.90.png")},74053,e=>{e.q("./_next/static/media/footbg.0t8s8.~vv-_a6.webp")},12154,e=>{e.q("./_next/static/media/water-shader.0gkzvmuadecql.png")},4380,27897,59428,16329,e=>{"use strict";e.i(47167);let t=new Map;function a(e,t=Date.now()){if(!e||"object"!=typeof e)return!1;let i=Date.parse(e.expiresAt);return"string"==typeof e.attemptToken&&/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(e.attemptToken)&&e.attemptToken.length<=1500&&Number.isFinite(i)&&i>t}function i(e){return"https://app.rene.co/signup"===e?"https://api.rene.co/api/v1/web-signup/registration-attempt":"https://app.rene.build/signup"===e?"https://api.rene.build/api/v1/web-signup/registration-attempt":null}async function r(e,t=fetch){let n,o=i(e);if(!o)return null;let s=new AbortController,l=new Promise((e,t)=>{n=setTimeout(()=>{s.abort(),t(Error("signup_handoff_timeout"))},5e3)});try{let e=await Promise.race([t(o,{method:"POST",credentials:"omit",referrerPolicy:"no-referrer",signal:s.signal}),l]);if(!e.ok||!e.body)return null;let i=e.body.getReader(),r=new TextDecoder,n="",u=0;try{for(;;){let e=await Promise.race([i.read(),l]);if(e.done)break;if((u+=e.value.byteLength)>4096)return null;n+=r.decode(e.value,{stream:!0})}n+=r.decode()}finally{i.cancel().catch(()=>{}),i.releaseLock()}let c=JSON.parse(n);return"issued"===c.status&&a(c)?{attemptToken:c.attemptToken,expiresAt:c.expiresAt}:null}catch{return null}finally{clearTimeout(n)}}function n(e){return new URLSearchParams(e.length<=16384&&new TextEncoder().encode(e).byteLength<=16384?e:"")}function o({userAgent:e="",platform:t="",maxTouchPoints:a=0}={}){return/Android/i.test(e)?"android-unsupported":/iPhone|iPad|iPod/i.test(e)||"MacIntel"===t&&a>1?"apple-mobile":/Macintosh|Mac OS X/i.test(e)||/^Mac/i.test(t)?"mac-desktop":"desktop-qr"}function s(e,t="production"){return("preview"===t||"development"===t)&&("localhost"===e||"127.0.0.1"===e||"::1"===e||"rene.build"===e||/^192\.168(?:\.\d{1,3}){2}$/.test(e)||/^10(?:\.\d{1,3}){3}$/.test(e)||/^172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2}$/.test(e)||e.endsWith(".local")||e.endsWith(".vercel.app"))}function l(e){return"https://app.rene.build/signup"===e||"https://app.rene.co/signup"===e}function u(e,t,a,i=!1,r=!1){let o=n(t);i&&o.set("surface",a);let s=h(e,o,a);if(!s)return null;let l=new URL(s),g=["gclid","gbraid","wbraid"].flatMap(e=>o.getAll(e).map(t=>[e,t]));if(1===g.length){let[e,t]=g[0];/^[A-Za-z0-9_-]{1,512}$/.test(t)&&(l.hash=new URLSearchParams({[e]:t}).toString(),l.href.length>16384&&(l.hash=""))}return d(t,r)&&c(l,o),l.href}function c(e,t){let a=t.getAll("fbclid");if(1!==a.length||!/^[A-Za-z0-9_-]{1,512}$/.test(a[0]))return;let i=e.hash,r=new URLSearchParams(e.hash.slice(1));r.set("fbclid",a[0]),e.hash=r.toString(),e.href.length>16384&&(e.hash=i)}function h(e,t,a){if(!l(e))return null;let i=new URL(e),r=t.get("c");r&&r.length<=64&&i.searchParams.set("c",r);let n=t.get("surface");i.searchParams.set("surface",n&&n.length<=64?n:a.slice(0,64));let o=t.getAll("need");1===o.length&&/^[a-z0-9-]{1,64}$/.test(o[0])&&i.searchParams.set("need",o[0]);let s=new Set,u=0;for(let[e,a]of["utm_id","utm_ad_id","utm_source","utm_medium","utm_campaign","utm_content","utm_publisher","utm_placement","utm_term"].flatMap(e=>t.has(e)?[[e,t.get(e)]]:[])){if(!["utm_id","utm_ad_id"].includes(e)||1===t.getAll(e).length&&/^[A-Za-z0-9_-]{1,128}$/.test(a??"")){if(u>=12)break;!s.has(e)&&(s.add(e),1===t.getAll(e).length&&a&&!(a.length>128)&&/^[\p{L}\p{N} _.~-]{1,128}$/u.test(a)&&(i.searchParams.set(e,a),i.href.length>16384?i.searchParams.delete(e):u+=1))}}return i.href}function d(e,t=!1){if(!t)return!1;let a=n(e);return 1===a.getAll("utm_source").length&&1===a.getAll("utm_medium").length&&["meta","facebook","instagram"].includes((a.get("utm_source")??"").toLowerCase())&&["paid_social","paid","cpc"].includes((a.get("utm_medium")??"").toLowerCase())}function g(e,t,i,r=!1,o=null,s=Date.now()){if(!d(t,r))return u(e,t,i);let l=n(t),f=new URLSearchParams;for(let e of["utm_source","utm_medium"])f.set(e,l.get(e));for(let[e,t]of l)"utm_source"!==e&&"utm_medium"!==e&&f.append(e,t);let p=h(e,f,i);if(!p)return null;let m=new URL(p),v=new URLSearchParams({meta_handoff:"1"});for(let e of(a(o,s)&&(v.set("token",o.attemptToken),v.set("meta_expires",o.expiresAt)),m.hash=v.toString(),[...m.searchParams.keys()].reverse())){if(m.href.length<=16384)break;"utm_id"!==e&&"utm_source"!==e&&"utm_medium"!==e&&"need"!==e&&m.searchParams.delete(e)}return m.href.length>16384&&(m.hash="meta_handoff=1"),v.has("token")&&"#meta_handoff=1"!==m.hash&&c(m,l),m.href}e.s(["loadClawlyMetaHandoff",0,function(e){return i(e)?(t.has(e)||t.set(e,r(e)),t.get(e)):Promise.resolve(null)},"validClawlyMetaHandoff",0,a],27897),e.s(["buildClawlyMetaWebSignupUrl",0,g,"buildClawlyWebLoginEvent",0,function(e,t){return{event:"say_hi_to_clawly_open_login",action:"open_login",surface:e,route:"login-door",channel:"web",hasMessageUrl:!!t}},"buildClawlyWebLoginUrl",0,function(e,t,a,i=!1,r){let n=d(t,i)&&void 0!==r?g(e,t,a,!0,r):u(e,t,a,!1,i);if(!n)return null;let o=new URL(n);return o.pathname="/login",o.href},"buildClawlyWebSignupEvent",0,function(e,t){return{event:"say_hi_to_clawly_open_signup",action:"open_signup",surface:e,route:"signup-door",channel:"web",hasMessageUrl:!!t}},"buildClawlyWebSignupUrl",0,u,"canShowClawlyWebSignup",0,function(e,t="auto"){if("auto"!==t)return"desktop"===t||"android"===t;let a=o(e);return"desktop-qr"===a||"android-unsupported"===a},"detectClawlyDeviceRoute",0,o,"isClawlyMetaAdEntry",0,d,"isClawlyPaidAdEntry",0,function(e){let t=n(e);return d(e,!0)||1===t.getAll("utm_source").length&&"google"===t.get("utm_source")&&1===t.getAll("utm_medium").length&&"cpc"===t.get("utm_medium")},"isClawlyRouteOverrideAllowed",0,s,"readClawlyRouteOverride",0,function(e,t,a="production"){if(!s(e,a))return"auto";let i=n(t).get("sayHiRoute");return["iphone","mac","desktop","android","unconfigured"].includes(i)?i:"auto"},"validateClawlyWebSignupConfig",0,function(e,t){if(e){if(!l(e))throw Error("NEXT_PUBLIC_CLAWLY_WEB_SIGNUP_URL must be a canonical app signup URL.");if(e!==("production"===t?"https://app.rene.co/signup":"https://app.rene.build/signup"))throw Error("NEXT_PUBLIC_CLAWLY_WEB_SIGNUP_URL must target the same environment as the site.")}}],59428);let f={en:"Hi Rene! What can you help me with?","zh-CN":"你好 Rene！你可以帮我做些什么？","zh-TW":"你好 Rene！你可以幫我做些什麼？",fr:"Salut Rene ! Que peux-tu faire pour moi ?",ja:"こんにちは、Rene！どんなことを手伝ってくれる？"};e.s(["clawlyGreetings",0,f,"readClawlyGreeting",0,function(){try{let e="u"<typeof navigator?void 0:navigator.languages?.[0]??navigator.language;return function(e="en"){let t=e.toLowerCase().replace(/_/g,"-");return t.startsWith("zh")?/hant|tw|hk|mo/.test(t)?f["zh-TW"]:f["zh-CN"]:t.startsWith("fr")?f.fr:t.startsWith("ja")?f.ja:f.en}(e||Intl.DateTimeFormat().resolvedOptions().locale)}catch{return f.en}}],16329);let p=f.en,m="16067770334".trim()??"",v="rene_app_bot".trim()??"";function x(e){return e.trim().replace(/^@/,"").replace(/[^A-Za-z0-9_]/g,"")}let _="https://app.rene.co/signup".trim()??"";e.s(["SAY_HI_TO_CLAWLY_INITIAL_MESSAGE",0,p,"buildClawlyMessagesUrl",0,function({recipient:e,body:t=p}={}){let a;if(!e)return"https://app.rene.co/message";let i=(a=e.trim()).includes("@")?a:a.replace(/[()\s.-]/g,"");return i?`imessage://${i}&body=${encodeURIComponent(t)}`:null},"buildClawlyTelegramUrl",0,function({username:e=v,signupUrl:t=_,search:a=""}={}){if(!x(e))return null;let i=u(t,a,"telegram-entry");if(!i)return null;let r=new URL(i);return r.searchParams.set("surface","telegram-entry"),r.href},"buildClawlyWhatsappUrl",0,function({number:e=m,body:t=p}={}){let a=e.trim().replace(/[^\d]/g,"");return a?`https://wa.me/${a}?text=${encodeURIComponent(t)}`:null},"clawlyMetaAdsEnabled",0,!0,"clawlySiteEnvironment",0,"production","clawlyTelegramUsername",0,v,"clawlyWebSignupUrl",0,_,"clawlyWhatsappNumber",0,m,"normalizeTelegramUsername",0,x],4380)},48845,e=>{"use strict";var t=e.i(59428);let a="text-rene-entry-b-v2",i=["messages","whatsapp","telegram"],r=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;function n({variant:e,channel:o,surface:s,entryId:l,search:u=""}){if("onboarding"!==e||!i.includes(o)||!["hero-v1","hero-v2","hero-prelaunch","download-cta-v2","site-header","island","stories","paid-ad"].includes(s))return null;let c="paid-ad"===s||(0,t.isClawlyPaidAdEntry)(u);return{experiment:a,variant:e,channel:o,surface:s,...r.test(l??"")?{utm_entry_id:l}:{},utm_entry_origin:c?"paid-ad":"text-rene",utm_entry_cohort:c?"paid-ad-entry-v1":a}}e.s(["textReneAssignment",0,function(){return"onboarding"},"textReneEntryUrl",0,function({signupUrl:e,search:o,channel:s,surface:l,entryId:u,metaEnabled:c=!1,handoff:h}){if(!n({variant:"onboarding",channel:s,surface:l}))return null;let d=function({signupUrl:e,search:n,channel:o,entryId:s,metaEnabled:l=!1,handoff:u,paidEntry:c=!1}){if(!i.includes(o))return null;let h=(0,t.buildClawlyWebLoginUrl)(e,n,`${o}-entry`,l,u);if(!h)return null;let d=new URL(h);d.searchParams.set("surface",`${o}-entry`);let g=new URLSearchParams(d.search),f=d.hash;d.hash="",d.search="";let p=c||(0,t.isClawlyPaidAdEntry)(n);d.searchParams.set("utm_entry_origin",p?"paid-ad":"text-rene"),d.searchParams.set("utm_entry_cohort",p?"paid-ad-entry-v1":a),r.test(s??"")&&d.searchParams.set("utm_entry_id",s);let m=[...d.searchParams].length;for(let[e,t]of g)!e.startsWith("utm_entry_")&&(!e.startsWith("utm_")||!(m>=12))&&(d.searchParams.set(e,t),d.href.length>16384?d.searchParams.delete(e):e.startsWith("utm_")&&m++);return d.hash=f,d.href.length>16384&&(d.hash=f.includes("meta_handoff=1")?"meta_handoff=1":""),d.toString()}({signupUrl:e,search:o,channel:s,entryId:u,metaEnabled:c,handoff:h,paidEntry:"paid-ad"===l});if(!d)return null;let g=new URL(d),f=new URL("app.rene.co"===g.hostname?"https://api.rene.co/api/v1/web-entry":"https://api.rene.build/api/v1/web-entry");if(f.search=g.search,f.hash=g.hash,f.searchParams.delete("surface"),f.searchParams.set("channel",s),f.searchParams.set("entry_surface",(0,t.isClawlyPaidAdEntry)(o)?"paid-ad":l),f.href.length>16384)for(let e of(f.hash=g.hash.includes("meta_handoff=1")?"meta_handoff=1":"",[...f.searchParams.keys()].reverse())){if(f.href.length<=16384)break;e.startsWith("utm_")&&!e.startsWith("utm_entry_")&&f.searchParams.delete(e)}return f.href.length<=16384?f.href:null},"textReneExposure",0,n])},37881,26726,573,e=>{"use strict";var t=e.i(71645);let a=`#version 300 es
precision mediump float;

layout(location = 0) in vec4 a_position;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_imageAspectRatio;
uniform float u_originX;
uniform float u_originY;
uniform float u_worldWidth;
uniform float u_worldHeight;
uniform float u_fit;
uniform float u_scale;
uniform float u_rotation;
uniform float u_offsetX;
uniform float u_offsetY;

out vec2 v_objectUV;
out vec2 v_objectBoxSize;
out vec2 v_responsiveUV;
out vec2 v_responsiveBoxGivenSize;
out vec2 v_patternUV;
out vec2 v_patternBoxSize;
out vec2 v_imageUV;

vec3 getBoxSize(float boxRatio, vec2 givenBoxSize) {
  vec2 box = vec2(0.);
  // fit = none
  box.x = boxRatio * min(givenBoxSize.x / boxRatio, givenBoxSize.y);
  float noFitBoxWidth = box.x;
  if (u_fit == 1.) { // fit = contain
    box.x = boxRatio * min(u_resolution.x / boxRatio, u_resolution.y);
  } else if (u_fit == 2.) { // fit = cover
    box.x = boxRatio * max(u_resolution.x / boxRatio, u_resolution.y);
  }
  box.y = box.x / boxRatio;
  return vec3(box, noFitBoxWidth);
}

void main() {
  gl_Position = a_position;

  vec2 uv = gl_Position.xy * .5;
  vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
  vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
  givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
  float r = u_rotation * 3.14159265358979323846 / 180.;
  mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);


  // ===================================================

  float fixedRatio = 1.;
  vec2 fixedRatioBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );

  v_objectBoxSize = getBoxSize(fixedRatio, fixedRatioBoxGivenSize).xy;
  vec2 objectWorldScale = u_resolution.xy / v_objectBoxSize;

  v_objectUV = uv;
  v_objectUV *= objectWorldScale;
  v_objectUV += boxOrigin * (objectWorldScale - 1.);
  v_objectUV += graphicOffset;
  v_objectUV /= u_scale;
  v_objectUV = graphicRotation * v_objectUV;

  // ===================================================

  v_responsiveBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  float responsiveRatio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
  vec2 responsiveBoxSize = getBoxSize(responsiveRatio, v_responsiveBoxGivenSize).xy;
  vec2 responsiveBoxScale = u_resolution.xy / responsiveBoxSize;

  #ifdef ADD_HELPERS
  v_responsiveHelperBox = uv;
  v_responsiveHelperBox *= responsiveBoxScale;
  v_responsiveHelperBox += boxOrigin * (responsiveBoxScale - 1.);
  #endif

  v_responsiveUV = uv;
  v_responsiveUV *= responsiveBoxScale;
  v_responsiveUV += boxOrigin * (responsiveBoxScale - 1.);
  v_responsiveUV += graphicOffset;
  v_responsiveUV /= u_scale;
  v_responsiveUV.x *= responsiveRatio;
  v_responsiveUV = graphicRotation * v_responsiveUV;
  v_responsiveUV.x /= responsiveRatio;

  // ===================================================

  float patternBoxRatio = givenBoxSize.x / givenBoxSize.y;
  vec2 patternBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  patternBoxRatio = patternBoxGivenSize.x / patternBoxGivenSize.y;

  vec3 boxSizeData = getBoxSize(patternBoxRatio, patternBoxGivenSize);
  v_patternBoxSize = boxSizeData.xy;
  float patternBoxNoFitBoxWidth = boxSizeData.z;
  vec2 patternBoxScale = u_resolution.xy / v_patternBoxSize;

  v_patternUV = uv;
  v_patternUV += graphicOffset / patternBoxScale;
  v_patternUV += boxOrigin;
  v_patternUV -= boxOrigin / patternBoxScale;
  v_patternUV *= u_resolution.xy;
  v_patternUV /= u_pixelRatio;
  if (u_fit > 0.) {
    v_patternUV *= (patternBoxNoFitBoxWidth / v_patternBoxSize.x);
  }
  v_patternUV /= u_scale;
  v_patternUV = graphicRotation * v_patternUV;
  v_patternUV += boxOrigin / patternBoxScale;
  v_patternUV -= boxOrigin;
  // x100 is a default multiplier between vertex and fragmant shaders
  // we use it to avoid UV presision issues
  v_patternUV *= .01;

  // ===================================================

  vec2 imageBoxSize;
  if (u_fit == 1.) { // contain
    imageBoxSize.x = min(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else if (u_fit == 2.) { // cover
    imageBoxSize.x = max(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else {
    imageBoxSize.x = min(10.0, 10.0 / u_imageAspectRatio * u_imageAspectRatio);
  }
  imageBoxSize.y = imageBoxSize.x / u_imageAspectRatio;
  vec2 imageBoxScale = u_resolution.xy / imageBoxSize;

  v_imageUV = uv;
  v_imageUV *= imageBoxScale;
  v_imageUV += boxOrigin * (imageBoxScale - 1.);
  v_imageUV += graphicOffset;
  v_imageUV /= u_scale;
  v_imageUV.x *= u_imageAspectRatio;
  v_imageUV = graphicRotation * v_imageUV;
  v_imageUV.x /= u_imageAspectRatio;

  v_imageUV += .5;
  v_imageUV.y = 1. - v_imageUV.y;
}`,i=8294400;class r{parentElement;canvasElement;gl;program=null;uniformLocations={};fragmentShader;rafId=null;lastRenderTime=0;currentFrame=0;speed=0;currentSpeed=0;providedUniforms;mipmaps=[];hasBeenDisposed=!1;resolutionChanged=!0;textures=new Map;minPixelRatio;maxPixelCount;isSafari=(function(){let e=navigator.userAgent.toLowerCase();return e.includes("safari")&&!e.includes("chrome")&&!e.includes("android")})();uniformCache={};textureUnitMap=new Map;ownerDocument;constructor(e,t,a,r,n=0,s=0,l=2,u=i,c=[]){if(e?.nodeType===1)this.parentElement=e;else throw Error("Paper Shaders: parent element must be an HTMLElement");if(this.ownerDocument=e.ownerDocument,!this.ownerDocument.querySelector("style[data-paper-shader]")){const e=this.ownerDocument.createElement("style");e.innerHTML=o,e.setAttribute("data-paper-shader",""),this.ownerDocument.head.prepend(e)}const h=this.ownerDocument.createElement("canvas");this.canvasElement=h,this.parentElement.prepend(h),this.fragmentShader=t,this.providedUniforms=a,this.mipmaps=c,this.currentFrame=s,this.minPixelRatio=l,this.maxPixelCount=u;const d=h.getContext("webgl2",r);if(!d)throw Error("Paper Shaders: WebGL is not supported in this browser");this.gl=d,this.initProgram(),this.setupPositionAttribute(),this.setupUniforms(),this.setUniformValues(this.providedUniforms),this.setupResizeObserver(),visualViewport?.addEventListener("resize",this.handleVisualViewportChange),this.setSpeed(n),this.parentElement.setAttribute("data-paper-shader",""),this.parentElement.paperShaderMount=this,this.ownerDocument.addEventListener("visibilitychange",this.handleDocumentVisibilityChange)}initProgram=()=>{let e=function(e,t,a){let i=e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT),r=i?i.precision:null;r&&r<23&&(t=t.replace(/precision\s+(lowp|mediump)\s+float;/g,"precision highp float;"),a=a.replace(/precision\s+(lowp|mediump)\s+float/g,"precision highp float").replace(/\b(uniform|varying|attribute)\s+(lowp|mediump)\s+(\w+)/g,"$1 highp $3"));let o=n(e,e.VERTEX_SHADER,t),s=n(e,e.FRAGMENT_SHADER,a);if(!o||!s)return null;let l=e.createProgram();return l?(e.attachShader(l,o),e.attachShader(l,s),e.linkProgram(l),e.getProgramParameter(l,e.LINK_STATUS))?(e.detachShader(l,o),e.detachShader(l,s),e.deleteShader(o),e.deleteShader(s),l):(console.error("Unable to initialize the shader program: "+e.getProgramInfoLog(l)),e.deleteProgram(l),e.deleteShader(o),e.deleteShader(s),null):null}(this.gl,a,this.fragmentShader);e&&(this.program=e)};setupPositionAttribute=()=>{let e=this.gl.getAttribLocation(this.program,"a_position"),t=this.gl.createBuffer();this.gl.bindBuffer(this.gl.ARRAY_BUFFER,t),this.gl.bufferData(this.gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),this.gl.STATIC_DRAW),this.gl.enableVertexAttribArray(e),this.gl.vertexAttribPointer(e,2,this.gl.FLOAT,!1,0,0)};setupUniforms=()=>{let e={u_time:this.gl.getUniformLocation(this.program,"u_time"),u_pixelRatio:this.gl.getUniformLocation(this.program,"u_pixelRatio"),u_resolution:this.gl.getUniformLocation(this.program,"u_resolution")};Object.entries(this.providedUniforms).forEach(([t,a])=>{if(e[t]=this.gl.getUniformLocation(this.program,t),a instanceof HTMLImageElement){let a=`${t}AspectRatio`;e[a]=this.gl.getUniformLocation(this.program,a)}}),this.uniformLocations=e};renderScale=1;parentWidth=0;parentHeight=0;parentDevicePixelWidth=0;parentDevicePixelHeight=0;devicePixelsSupported=!1;resizeObserver=null;setupResizeObserver=()=>{this.resizeObserver=new ResizeObserver(([e])=>{if(e?.borderBoxSize[0]){let t=e.devicePixelContentBoxSize?.[0];void 0!==t&&(this.devicePixelsSupported=!0,this.parentDevicePixelWidth=t.inlineSize,this.parentDevicePixelHeight=t.blockSize),this.parentWidth=e.borderBoxSize[0].inlineSize,this.parentHeight=e.borderBoxSize[0].blockSize}this.handleResize()}),this.resizeObserver.observe(this.parentElement)};handleVisualViewportChange=()=>{this.resizeObserver?.disconnect(),this.setupResizeObserver()};handleResize=()=>{let e=0,t=0,a=Math.max(1,window.devicePixelRatio),i=visualViewport?.scale??1;if(this.devicePixelsSupported){let r=Math.max(1,this.minPixelRatio/a);e=this.parentDevicePixelWidth*r*i,t=this.parentDevicePixelHeight*r*i}else{var r;let n,o,s=Math.max(a,this.minPixelRatio)*i;this.isSafari&&(s*=Math.max(1,(r=this.ownerDocument,(o=Math.round(100*(n=outerWidth/((visualViewport?.scale??1)*(visualViewport?.width??window.innerWidth)+(window.innerWidth-r.documentElement.clientWidth)))))%5==0?o/100:33===o?1/3:67===o?2/3:133===o?4/3:n))),e=Math.round(this.parentWidth)*s,t=Math.round(this.parentHeight)*s}let n=Math.min(1,Math.sqrt(this.maxPixelCount)/Math.sqrt(e*t)),o=Math.round(e*n),s=Math.round(t*n),l=o/Math.round(this.parentWidth);(this.canvasElement.width!==o||this.canvasElement.height!==s||this.renderScale!==l)&&(this.renderScale=l,this.canvasElement.width=o,this.canvasElement.height=s,this.resolutionChanged=!0,this.gl.viewport(0,0,this.gl.canvas.width,this.gl.canvas.height),this.render(performance.now()))};render=e=>{if(this.hasBeenDisposed)return;if(null===this.program)return void console.warn("Tried to render before program or gl was initialized");let t=e-this.lastRenderTime;this.lastRenderTime=e,0!==this.currentSpeed&&(this.currentFrame+=t*this.currentSpeed),this.gl.clear(this.gl.COLOR_BUFFER_BIT),this.gl.useProgram(this.program),this.gl.uniform1f(this.uniformLocations.u_time,.001*this.currentFrame),this.resolutionChanged&&(this.gl.uniform2f(this.uniformLocations.u_resolution,this.gl.canvas.width,this.gl.canvas.height),this.gl.uniform1f(this.uniformLocations.u_pixelRatio,this.renderScale),this.resolutionChanged=!1),this.gl.drawArrays(this.gl.TRIANGLES,0,6),0!==this.currentSpeed?this.requestRender():this.rafId=null};requestRender=()=>{null!==this.rafId&&cancelAnimationFrame(this.rafId),this.rafId=requestAnimationFrame(this.render)};setTextureUniform=(e,t)=>{if(!t.complete||0===t.naturalWidth)throw Error(`Paper Shaders: image for uniform ${e} must be fully loaded`);let a=this.textures.get(e);a&&this.gl.deleteTexture(a),this.textureUnitMap.has(e)||this.textureUnitMap.set(e,this.textureUnitMap.size);let i=this.textureUnitMap.get(e);this.gl.activeTexture(this.gl.TEXTURE0+i);let r=this.gl.createTexture();this.gl.bindTexture(this.gl.TEXTURE_2D,r),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,this.gl.RGBA,this.gl.UNSIGNED_BYTE,t),this.mipmaps.includes(e)&&(this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR));let n=this.gl.getError();if(n!==this.gl.NO_ERROR||null===r)return void console.error("Paper Shaders: WebGL error when uploading texture:",n);this.textures.set(e,r);let o=this.uniformLocations[e];if(o){this.gl.uniform1i(o,i);let a=`${e}AspectRatio`,r=this.uniformLocations[a];if(r){let e=t.naturalWidth/t.naturalHeight;this.gl.uniform1f(r,e)}}};areUniformValuesEqual=(e,t)=>e===t||!!(Array.isArray(e)&&Array.isArray(t))&&e.length===t.length&&e.every((e,a)=>this.areUniformValuesEqual(e,t[a]));setUniformValues=e=>{this.gl.useProgram(this.program),Object.entries(e).forEach(([e,t])=>{let a=t;if(t instanceof HTMLImageElement&&(a=`${t.src.slice(0,200)}|${t.naturalWidth}x${t.naturalHeight}`),this.areUniformValuesEqual(this.uniformCache[e],a))return;this.uniformCache[e]=a;let i=this.uniformLocations[e];if(!i)return void console.warn(`Uniform location for ${e} not found`);if(t instanceof HTMLImageElement)this.setTextureUniform(e,t);else if(Array.isArray(t)){let a=null,r=null;if(void 0!==t[0]&&Array.isArray(t[0])){let i=t[0].length;if(!t.every(e=>e.length===i))return void console.warn(`All child arrays must be the same length for ${e}`);a=t.flat(),r=i}else r=(a=t).length;switch(r){case 2:this.gl.uniform2fv(i,a);break;case 3:this.gl.uniform3fv(i,a);break;case 4:this.gl.uniform4fv(i,a);break;case 9:this.gl.uniformMatrix3fv(i,!1,a);break;case 16:this.gl.uniformMatrix4fv(i,!1,a);break;default:console.warn(`Unsupported uniform array length: ${r}`)}}else"number"==typeof t?this.gl.uniform1f(i,t):"boolean"==typeof t?this.gl.uniform1i(i,+!!t):console.warn(`Unsupported uniform type for ${e}: ${typeof t}`)})};getCurrentFrame=()=>this.currentFrame;setFrame=e=>{this.currentFrame=e,this.lastRenderTime=performance.now(),this.render(performance.now())};setSpeed=(e=1)=>{this.speed=e,this.setCurrentSpeed(this.ownerDocument.hidden?0:e)};setCurrentSpeed=e=>{this.currentSpeed=e,null===this.rafId&&0!==e&&(this.lastRenderTime=performance.now(),this.rafId=requestAnimationFrame(this.render)),null!==this.rafId&&0===e&&(cancelAnimationFrame(this.rafId),this.rafId=null)};setMaxPixelCount=(e=i)=>{this.maxPixelCount=e,this.handleResize()};setMinPixelRatio=(e=2)=>{this.minPixelRatio=e,this.handleResize()};setUniforms=e=>{this.setUniformValues(e),this.providedUniforms={...this.providedUniforms,...e},this.render(performance.now())};handleDocumentVisibilityChange=()=>{this.setCurrentSpeed(this.ownerDocument.hidden?0:this.speed)};dispose=()=>{this.hasBeenDisposed=!0,null!==this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.gl&&this.program&&(this.textures.forEach(e=>{this.gl.deleteTexture(e)}),this.textures.clear(),this.gl.deleteProgram(this.program),this.program=null,this.gl.bindBuffer(this.gl.ARRAY_BUFFER,null),this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,null),this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,null),this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,null),this.gl.getError()),this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=null),visualViewport?.removeEventListener("resize",this.handleVisualViewportChange),this.ownerDocument.removeEventListener("visibilitychange",this.handleDocumentVisibilityChange),this.uniformLocations={},this.canvasElement.remove(),delete this.parentElement.paperShaderMount}}function n(e,t,a){let i=e.createShader(t);return i?(e.shaderSource(i,a),e.compileShader(i),e.getShaderParameter(i,e.COMPILE_STATUS))?i:(console.error("An error occurred compiling the shaders: "+e.getShaderInfoLog(i)),e.deleteShader(i),null):null}let o=`@layer paper-shaders {
  :where([data-paper-shader]) {
    isolation: isolate;
    position: relative;

    & canvas {
      contain: strict;
      display: block;
      position: absolute;
      inset: 0;
      z-index: -1;
      width: 100%;
      height: 100%;
      border-radius: inherit;
      corner-shape: inherit;
    }
  }
}`;function s(e){if(e.naturalWidth<1024&&e.naturalHeight<1024){if(e.naturalWidth<1||e.naturalHeight<1)return;let t=e.naturalWidth/e.naturalHeight;e.width=Math.round(t>1?1024*t:1024),e.height=Math.round(t>1?1024:1024/t)}}e.s(["ShaderMount",0,r,"isPaperShaderElement",0,function(e){return"paperShaderMount"in e}],26726);var l=e.i(43476);async function u(e){let t={},a=[];return Object.entries(e).forEach(([e,i])=>{if("string"==typeof i){let r=i||"data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";if(!(e=>{try{if(e.startsWith("/"))return!0;return new URL(e),!0}catch{return!1}})(r))return void console.warn(`Uniform "${e}" has invalid URL "${r}". Skipping image loading.`);let n=new Promise((a,i)=>{let n=new Image;(e=>{try{if(e.startsWith("/"))return!1;return new URL(e,window.location.origin).origin!==window.location.origin}catch{return!1}})(r)&&(n.crossOrigin="anonymous"),n.onload=()=>{s(n),t[e]=n,a()},n.onerror=()=>{console.error(`Could not set uniforms. Failed to load image at ${r}`),i()},n.src=r});a.push(n)}else i instanceof HTMLImageElement&&s(i),t[e]=i}),await Promise.all(a),t}let c=(0,t.forwardRef)(function({fragmentShader:e,uniforms:a,webGlContextAttributes:i,speed:n=0,frame:o=0,width:s,height:c,minPixelRatio:h,maxPixelCount:d,mipmaps:g,style:f,...p},m){var v;let x,_,[y,w]=(0,t.useState)(!1),A=(0,t.useRef)(null),S=(0,t.useRef)(null),b=(0,t.useRef)(i);(0,t.useEffect)(()=>((async()=>{let t=await u(a);A.current&&!S.current&&(S.current=new r(A.current,e,t,b.current,n,o,h,d,g),w(!0))})(),()=>{S.current?.dispose(),S.current=null}),[e]),(0,t.useEffect)(()=>{let e=!1;return(async()=>{let t=await u(a);e||S.current?.setUniforms(t)})(),()=>{e=!0}},[a,y]),(0,t.useEffect)(()=>{S.current?.setSpeed(n)},[n,y]),(0,t.useEffect)(()=>{S.current?.setMaxPixelCount(d)},[d,y]),(0,t.useEffect)(()=>{S.current?.setMinPixelRatio(h)},[h,y]),(0,t.useEffect)(()=>{S.current?.setFrame(o)},[o,y]);let E=(v=[A,m],x=t.useRef(void 0),_=t.useCallback(e=>{let t=v.map(t=>{if(null!=t){if("function"==typeof t){let a=t(e);return"function"==typeof a?a:()=>{t(null)}}return t.current=e,()=>{t.current=null}}});return()=>{t.forEach(e=>e?.())}},v),t.useMemo(()=>v.every(e=>null==e)?null:e=>{x.current&&(x.current(),x.current=void 0),null!=e&&(x.current=_(e))},v));return(0,l.jsx)("div",{ref:E,style:void 0!==s||void 0!==c?{width:"string"==typeof s&&!1===isNaN(+s)?+s:s,height:"string"==typeof c&&!1===isNaN(+c)?+c:c,...f}:f,...p})});c.displayName="ShaderMount",e.s(["ShaderMount",0,c],37881),e.s(["colorPropsAreEqual",0,function(e,t){for(let a in e){if("colors"===a){let a=Array.isArray(e.colors),i=Array.isArray(t.colors);if(!a||!i){if(!1===Object.is(e.colors,t.colors))return!1;continue}if(e.colors?.length!==t.colors?.length||!e.colors?.every((e,a)=>e===t.colors?.[a]))return!1;continue}if(!1===Object.is(e[a],t[a]))return!1}return!0}],573)},2546,93344,e=>{"use strict";let t=`
#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846
`,a=`
vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}
`,i=`
  float hash11(float p) {
    p = fract(p * 0.3183099) + 0.1;
    p *= p + 19.19;
    return fract(p * p);
  }
`,r=`
  float hash21(vec2 p) {
    p = fract(p * vec2(0.3183099, 0.3678794)) + 0.1;
    p += dot(p, p + 19.19);
    return fract(p.x * p.y);
  }
`,n=`
  float randomR(vec2 p) {
    vec2 uv = floor(p) / 100. + .5;
    return texture(u_noiseTexture, fract(uv)).r;
  }
`,o=`
  vec2 randomGB(vec2 p) {
    vec2 uv = floor(p) / 100. + .5;
    return texture(u_noiseTexture, fract(uv)).gb;
  }
`,s=`
  color += 1. / 256. * (fract(sin(dot(.014 * gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453123) - .5);
`,l=`
vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
    -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
    + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy),
      dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
`,u=`
float fiberRandom(vec2 p) {
  vec2 uv = floor(p) / 100.;
  return texture(u_noiseTexture, fract(uv)).b;
}

float fiberValueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = fiberRandom(i);
  float b = fiberRandom(i + vec2(1.0, 0.0));
  float c = fiberRandom(i + vec2(0.0, 1.0));
  float d = fiberRandom(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float fiberNoiseFbm(in vec2 n, vec2 seedOffset) {
  float total = 0.0, amplitude = 1.;
  for (int i = 0; i < 4; i++) {
    n = rotate(n, .7);
    total += fiberValueNoise(n + seedOffset) * amplitude;
    n *= 2.;
    amplitude *= 0.6;
  }
  return total;
}

float fiberNoise(vec2 uv, vec2 seedOffset) {
  float epsilon = 0.001;
  float n1 = fiberNoiseFbm(uv + vec2(epsilon, 0.0), seedOffset);
  float n2 = fiberNoiseFbm(uv - vec2(epsilon, 0.0), seedOffset);
  float n3 = fiberNoiseFbm(uv + vec2(0.0, epsilon), seedOffset);
  float n4 = fiberNoiseFbm(uv - vec2(0.0, epsilon), seedOffset);
  return length(vec2(n1 - n2, n3 - n4)) / (2.0 * epsilon);
}
`;e.s(["colorBandingFix",0,s,"declarePI",0,t,"fiberNoise",0,u,"proceduralHash11",0,i,"proceduralHash21",0,r,"rotation2",0,a,"simplexNoise",0,l,"textureRandomizerGB",0,o,"textureRandomizerR",0,n],93344);let c=`#version 300 es
precision mediump float;

uniform float u_time;

uniform vec4 u_colorBack;
uniform vec4 u_colorHighlight;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform float u_size;
uniform float u_highlights;
uniform float u_layering;
uniform float u_edges;
uniform float u_caustic;
uniform float u_waves;

in vec2 v_imageUV;

out vec4 fragColor;

${t}
${a}
${l}

float getUvFrame(vec2 uv) {
  float aax = 2. * fwidth(uv.x);
  float aay = 2. * fwidth(uv.y);

  float left   = smoothstep(0., aax, uv.x);
  float right = 1.0 - smoothstep(1. - aax, 1., uv.x);
  float bottom = smoothstep(0., aay, uv.y);
  float top = 1.0 - smoothstep(1. - aay, 1., uv.y);

  return left * right * bottom * top;
}

mat2 rotate2D(float r) {
  return mat2(cos(r), sin(r), -sin(r), cos(r));
}

float getCausticNoise(vec2 uv, float t, float scale) {
  vec2 n = vec2(.1);
  vec2 N = vec2(.1);
  mat2 m = rotate2D(.5);
  for (int j = 0; j < 6; j++) {
    uv *= m;
    n *= m;
    vec2 q = uv * scale + float(j) + n + (.5 + .5 * float(j)) * (mod(float(j), 2.) - 1.) * t;
    n += sin(q);
    N += cos(q) / scale;
    scale *= 1.1;
  }
  return (N.x + N.y + 1.);
}

void main() {
  vec2 imageUV = v_imageUV;
  vec2 patternUV = v_imageUV - .5;
  patternUV = (patternUV * vec2(u_imageAspectRatio, 1.));
  patternUV /= (.01 + .09 * u_size);

  float t = u_time;

  float wavesNoise = snoise((.3 + .1 * sin(t)) * .1 * patternUV + vec2(0., .4 * t));

  float causticNoise = getCausticNoise(patternUV + u_waves * vec2(1., -1.) * wavesNoise, 2. * t, 1.5);

  causticNoise += u_layering * getCausticNoise(patternUV + 2. * u_waves * vec2(1., -1.) * wavesNoise, 1.5 * t, 2.);
  causticNoise = causticNoise * causticNoise;

  float edgesDistortion = smoothstep(0., .1, imageUV.x);
  edgesDistortion *= smoothstep(0., .1, imageUV.y);
  edgesDistortion *= (smoothstep(1., 1.1, imageUV.x) + (1.0 - smoothstep(.8, .95, imageUV.x)));
  edgesDistortion *= (1.0 - smoothstep(.9, 1., imageUV.y));
  edgesDistortion = mix(edgesDistortion, 1., u_edges);

  float causticNoiseDistortion = .02 * causticNoise * edgesDistortion;

  float wavesDistortion = .1 * u_waves * wavesNoise;

  imageUV += vec2(wavesDistortion, -wavesDistortion);
  imageUV += (u_caustic * causticNoiseDistortion);

  float frame = getUvFrame(imageUV);

  vec4 image = texture(u_image, imageUV);
  vec4 backColor = u_colorBack;
  backColor.rgb *= backColor.a;

  vec3 color = mix(backColor.rgb, image.rgb, image.a * frame);
  float opacity = backColor.a + image.a * frame;

  causticNoise = max(-.2, causticNoise);

  float hightlight = .025 * u_highlights * causticNoise;
  hightlight *= u_colorHighlight.a;
  color = mix(color, u_colorHighlight.rgb, .05 * u_highlights * causticNoise);
  opacity += hightlight;

  color += hightlight * (.5 + .5 * wavesNoise);
  opacity += hightlight * (.5 + .5 * wavesNoise);

  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
`;e.s(["waterFragmentShader",0,c],2546)},21449,e=>{"use strict";let t=(e,t,a)=>Math.min(Math.max(e,t),a),a=[0,0,0,1];e.s(["getShaderColorFromString",0,function(e){if(Array.isArray(e))return 4===e.length?e:3===e.length?[...e,1]:a;if("string"!=typeof e)return a;let i,r,n,o=1;if(e.startsWith("#")){var s;[i,r,n,o]=(3===(s=(s=e).replace(/^#/,"")).length&&(s=s.split("").map(e=>e+e).join("")),6===s.length&&(s+="ff"),[parseInt(s.slice(0,2),16)/255,parseInt(s.slice(2,4),16)/255,parseInt(s.slice(4,6),16)/255,parseInt(s.slice(6,8),16)/255])}else if(e.startsWith("rgb")){let t;[i,r,n,o]=(t=e.match(/^rgba?\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([0-9.]+))?\s*\)$/i))?[parseInt(t[1]??"0")/255,parseInt(t[2]??"0")/255,parseInt(t[3]??"0")/255,void 0===t[4]?1:parseFloat(t[4])]:[0,0,0,1]}else{let t;if(!e.startsWith("hsl"))return console.error("Unsupported color format",e),a;[i,r,n,o]=function(e){let t,a,i,[r,n,o,s]=e,l=r/360,u=n/100,c=o/100;if(0===n)t=a=i=c;else{let e=(e,t,a)=>(a<0&&(a+=1),a>1&&(a-=1),a<1/6)?e+(t-e)*6*a:a<.5?t:a<2/3?e+(t-e)*(2/3-a)*6:e,r=c<.5?c*(1+u):c+u-c*u,n=2*c-r;t=e(n,r,l+1/3),a=e(n,r,l),i=e(n,r,l-1/3)}return[t,a,i,s]}((t=e.match(/^hsla?\s*\(\s*(\d+)\s*,\s*(\d+)%\s*,\s*(\d+)%\s*(?:,\s*([0-9.]+))?\s*\)$/i))?[parseInt(t[1]??"0"),parseInt(t[2]??"0"),parseInt(t[3]??"0"),void 0===t[4]?1:parseFloat(t[4])]:[0,0,0,1])}return[t(i,0,1),t(r,0,1),t(n,0,1),t(o,0,1)]}])},31967,e=>{"use strict";e.s(["ShaderFitOptions",0,{none:0,contain:1,cover:2},"defaultObjectSizing",0,{fit:"contain",scale:1,rotation:0,offsetX:0,offsetY:0,originX:.5,originY:.5,worldWidth:0,worldHeight:0},"defaultPatternSizing",0,{fit:"none",scale:1,rotation:0,offsetX:0,offsetY:0,originX:.5,originY:.5,worldWidth:0,worldHeight:0}])},69818,e=>{"use strict";var t=e.i(71645),a=e.i(37881),i=e.i(573),r=e.i(2546),n=e.i(21449),o=e.i(31967),s=e.i(43476);let l={name:"Default",params:{...o.defaultObjectSizing,scale:.8,speed:1,frame:0,colorBack:"#909090",colorHighlight:"#ffffff",highlights:.07,layering:.5,edges:.8,waves:.3,caustic:.1,size:1}},u={name:"Abstract",params:{...o.defaultObjectSizing,fit:"cover",scale:3,speed:1,frame:0,colorBack:"#909090",colorHighlight:"#ffffff",highlights:0,layering:0,edges:1,waves:1,caustic:.4,size:.15}},c={name:"Streaming",params:{...o.defaultObjectSizing,fit:"contain",scale:.4,speed:2,frame:0,colorBack:"#909090",colorHighlight:"#ffffff",highlights:0,layering:0,edges:0,waves:.5,caustic:0,size:.5}},h=[l,{name:"Slow-mo",params:{...o.defaultObjectSizing,fit:"cover",scale:1,speed:.1,frame:0,colorBack:"#909090",colorHighlight:"#ffffff",highlights:.4,layering:0,edges:0,waves:0,caustic:.2,size:.7}},u,c],d=(0,t.memo)(function({speed:e=l.params.speed,frame:t=l.params.frame,colorBack:i=l.params.colorBack,colorHighlight:u=l.params.colorHighlight,image:c="",highlights:h=l.params.highlights,layering:d=l.params.layering,waves:g=l.params.waves,edges:f=l.params.edges,caustic:p=l.params.caustic,effectScale:m,size:v=void 0===m?l.params.size:10/9/m-1/9,fit:x=l.params.fit,scale:_=l.params.scale,rotation:y=l.params.rotation,originX:w=l.params.originX,originY:A=l.params.originY,offsetX:S=l.params.offsetX,offsetY:b=l.params.offsetY,worldWidth:E=l.params.worldWidth,worldHeight:R=l.params.worldHeight,...C}){let U={u_image:c,u_colorBack:(0,n.getShaderColorFromString)(i),u_colorHighlight:(0,n.getShaderColorFromString)(u),u_highlights:h,u_layering:d,u_waves:g,u_edges:f,u_caustic:p,u_size:v,u_fit:o.ShaderFitOptions[x],u_rotation:y,u_scale:_,u_offsetX:S,u_offsetY:b,u_originX:w,u_originY:A,u_worldWidth:E,u_worldHeight:R};return(0,s.jsx)(a.ShaderMount,{...C,speed:e,frame:t,fragmentShader:r.waterFragmentShader,mipmaps:["u_image"],uniforms:U})},i.colorPropsAreEqual);e.s(["Water",0,d,"waterPresets",0,h])},63074,e=>{"use strict";e.s(["millisecondsToSeconds",0,e=>e/1e3,"secondsToMilliseconds",0,e=>1e3*e])},76959,65566,e=>{"use strict";e.s(["clamp",0,(e,t,a)=>a>t?t:a<e?e:a],76959),e.i(47167).default,e.s(["invariant",0,()=>{},"warning",0,()=>{}],65566)},28409,56512,66857,e=>{"use strict";var t=e.i(63074),a=e.i(76959),i=e.i(65566);let r=(e,t,a=10)=>{let i="",r=Math.max(Math.round(t/a),2);for(let t=0;t<r;t++)i+=Math.round(1e4*e(t/(r-1)))/1e4+", ";return`linear(${i.substring(0,i.length-2)})`};function n(e){let t=0,a=e.next(t);for(;!a.done&&t<2e4;)t+=50,a=e.next(t);return t>=2e4?1/0:t}e.s(["generateLinearEasing",0,r],56512),e.s(["calcGeneratorDuration",0,n,"maxGeneratorDuration",0,2e4],66857);let o=.01,s=2,l=.005,u=.5;function c(e,t){return e*Math.sqrt(1-t*t)}let h=["duration","bounce"],d=["stiffness","damping","mass"];function g(e,t){return t.some(t=>void 0!==e[t])}function f(e=.3,p=.3){let m,v,x,_,y,w,A="object"!=typeof e?{visualDuration:e,keyframes:[0,1],bounce:p}:e,{restSpeed:S,restDelta:b}=A,E=A.keyframes[0],R=A.keyframes[A.keyframes.length-1],C={done:!1,value:E},{stiffness:U,damping:N,mass:P,duration:L,velocity:T,isResolvedFromDuration:O}=function(e){let r={velocity:0,stiffness:100,damping:10,mass:1,isResolvedFromDuration:!1,...e};if(!g(e,d)&&g(e,h))if(r.velocity=0,e.visualDuration){let t=2*Math.PI/(1.2*e.visualDuration),i=t*t,n=2*(0,a.clamp)(.05,1,1-(e.bounce||0))*Math.sqrt(i);r={...r,mass:1,stiffness:i,damping:n}}else{let n=function({duration:e=800,bounce:r=.3,velocity:n=0,mass:o=1}){let s,l;(0,i.warning)(e<=(0,t.secondsToMilliseconds)(10),"Spring duration must be 10 seconds or less","spring-duration-limit");let u=1-r;u=(0,a.clamp)(.05,1,u),e=(0,a.clamp)(.01,10,(0,t.millisecondsToSeconds)(e)),u<1?(s=t=>{let a=t*u,i=a*e;return .001-(a-n)/c(t,u)*Math.exp(-i)},l=t=>{let a=t*u*e,i=Math.pow(u,2)*Math.pow(t,2)*e,r=Math.exp(-a),o=c(Math.pow(t,2),u);return(a*n+n-i)*r*(-s(t)+.001>0?-1:1)/o}):(s=t=>-.001+Math.exp(-t*e)*((t-n)*e+1),l=t=>e*e*(n-t)*Math.exp(-t*e));let h=function(e,t,a){let i=a;for(let a=1;a<12;a++)i-=e(i)/t(i);return i}(s,l,5/e);if(e=(0,t.secondsToMilliseconds)(e),isNaN(h))return{stiffness:100,damping:10,duration:e};{let t=Math.pow(h,2)*o;return{stiffness:t,damping:2*u*Math.sqrt(o*t),duration:e}}}({...e,velocity:0});(r={...r,...n,mass:1}).isResolvedFromDuration=!0}return r}({...A,velocity:-(0,t.millisecondsToSeconds)(A.velocity||0)}),M=T||0,B=N/(2*Math.sqrt(U*P)),W=R-E,k=(0,t.millisecondsToSeconds)(Math.sqrt(U/P)),z=5>Math.abs(W);if(S||(S=z?o:s),b||(b=z?l:u),B<1)x=c(k,B),_=(M+B*k*W)/x,m=e=>R-Math.exp(-B*k*e)*(_*Math.sin(x*e)+W*Math.cos(x*e)),y=B*k*_+W*x,w=B*k*W-_*x,v=e=>Math.exp(-B*k*e)*(y*Math.sin(x*e)+w*Math.cos(x*e));else if(1===B){m=e=>R-Math.exp(-k*e)*(W+(M+k*W)*e);let e=M+k*W;v=t=>Math.exp(-k*t)*(k*e*t-M)}else{let e=k*Math.sqrt(B*B-1);m=t=>{let a=Math.exp(-B*k*t),i=Math.min(e*t,300);return R-a*((M+B*k*W)*Math.sinh(i)+e*W*Math.cosh(i))/e};let t=(M+B*k*W)/e,a=B*k*t-W*e,i=B*k*W-t*e;v=t=>{let r=Math.exp(-B*k*t),n=Math.min(e*t,300);return r*(a*Math.sinh(n)+i*Math.cosh(n))}}let D={calculatedDuration:O&&L||null,velocity:e=>(0,t.secondsToMilliseconds)(v(e)),next:e=>{if(!O&&B<1){let a=Math.exp(-B*k*e),i=Math.sin(x*e),r=Math.cos(x*e),n=R-a*(_*i+W*r);return C.done=Math.abs((0,t.secondsToMilliseconds)(a*(y*i+w*r)))<=S&&Math.abs(R-n)<=b,C.value=C.done?R:n,C}let a=m(e);return O?C.done=e>=L:C.done=Math.abs((0,t.secondsToMilliseconds)(v(e)))<=S&&Math.abs(R-a)<=b,C.value=C.done?R:a,C},toString:()=>{let e=Math.min(n(D),2e4),t=r(t=>D.next(e*t).value,e,30);return e+"ms "+t},toTransition:()=>{}};return D}f.applyToOptions=e=>{let a=function(e,a=100,i){let r=i({...e,keyframes:[0,a]}),o=Math.min(n(r),2e4);return{type:"keyframes",ease:e=>r.next(o*e).value/a,duration:(0,t.millisecondsToSeconds)(o)}}(e,100,f);return e.ease=a.ease,e.duration=(0,t.secondsToMilliseconds)(a.duration),e.type="keyframes",e},e.s(["spring",0,f],28409)},93698,e=>{"use strict";var t=e.i(28409);let a={firstSceneEntryDelayMs:100,sceneSpringVisualDuration:.48,sceneSpringBounce:.08,footerWaterSpeed:.15,footerWaterSize:5.3,footerWaterHighlights:0,footerWaterLayering:.79,footerWaterEdges:.81,footerWaterWaves:.05,footerWaterCaustic:.05,glassNavBlurPx:7,glassNavSaturate:4.25,glassNavBrightness:1.24,glassNavFillOpacity:.76,glassNavBorderOpacity:.04,glassNavBorderWidthPx:0,glassNavRadiusPx:32,glassNavShadowOuterOpacity:.03,glassNavShadowOuterBlurPx:4,glassNavShadowOuterYOffsetPx:1,glassNavShadowInnerOpacity:.52,glassNavShadowInnerSizePx:.5,glassNavMinHeightPx:48,glassNavGapPx:16,glassNavPaddingTopPx:3,glassNavPaddingRightPx:6,glassNavPaddingBottomPx:3,glassNavPaddingLeftPx:16,glassNavTopPx:14,glassNavMaxWidthPx:760,glassNavTransitionMs:360,glassNavLinkOpacity:.6,glassNavLinkFontSizePx:15,glassNavLinksHideFraction:.5,glassNavPrewarmFrames:2,glassNavPrewarmMs:96,textReneRadiusPx:16,textReneSquircle:1.5,textReneOutlineWidthPx:.3,textReneLightOutlineOpacity:.18,textReneLightShadowOpacity:.05,textReneLightShadowBlurPx:12,textReneLightShadowYOffsetPx:.5,textReneDarkOutlineOpacity:.9,textReneDarkShadowOpacity:.06,textReneDarkShadowBlurPx:3,textReneDarkShadowYOffsetPx:0,textReneTelegramOutlineWidthPx:.5,textReneTelegramOutlineOpacity:.1};(0,t.spring)(a.sceneSpringVisualDuration,a.sceneSpringBounce).toString(),e.s(["DEFAULT_LANDING_TUNING",0,a,"FOOTER_WATER_TUNING_KEYS",0,["footerWaterSpeed","footerWaterSize","footerWaterHighlights","footerWaterLayering","footerWaterEdges","footerWaterWaves","footerWaterCaustic"],"GLASS_NAV_TUNING_KEYS",0,["glassNavBlurPx","glassNavSaturate","glassNavBrightness","glassNavFillOpacity","glassNavBorderOpacity","glassNavBorderWidthPx","glassNavRadiusPx","glassNavShadowOuterOpacity","glassNavShadowOuterBlurPx","glassNavShadowOuterYOffsetPx","glassNavShadowInnerOpacity","glassNavShadowInnerSizePx","glassNavMinHeightPx","glassNavGapPx","glassNavPaddingTopPx","glassNavPaddingRightPx","glassNavPaddingBottomPx","glassNavPaddingLeftPx","glassNavTopPx","glassNavMaxWidthPx","glassNavTransitionMs","glassNavLinkOpacity","glassNavLinkFontSizePx","glassNavLinksHideFraction","glassNavPrewarmFrames","glassNavPrewarmMs"],"SCENE_TUNING_KEYS",0,["firstSceneEntryDelayMs","sceneSpringVisualDuration","sceneSpringBounce"],"TEXT_RENE_CTA_TUNING_KEYS",0,["textReneRadiusPx","textReneSquircle","textReneOutlineWidthPx","textReneLightOutlineOpacity","textReneLightShadowOpacity","textReneLightShadowBlurPx","textReneLightShadowYOffsetPx","textReneDarkOutlineOpacity","textReneDarkShadowOpacity","textReneDarkShadowBlurPx","textReneDarkShadowYOffsetPx","textReneTelegramOutlineWidthPx","textReneTelegramOutlineOpacity"],"copyText",0,function(e){if("u">typeof navigator&&navigator.clipboard?.writeText)return navigator.clipboard.writeText(e);if("u"<typeof document)return Promise.reject(Error("No clipboard API"));let t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.opacity="0",document.body.append(t),t.select();let a=document.execCommand("copy");return t.remove(),a?Promise.resolve():Promise.reject(Error("Copy command failed"))},"footerWaterShaderParams",0,function(e){return{speed:e.footerWaterSpeed,size:e.footerWaterSize,highlights:e.footerWaterHighlights,layering:e.footerWaterLayering,edges:e.footerWaterEdges,waves:e.footerWaterWaves,caustic:e.footerWaterCaustic}},"formatLandingTuningParams",0,function(e,t){let a=t.map(t=>{var a;return`  ${t}: ${Number.isInteger(a=e[t])?String(a):String(Number(a.toFixed(3)))},`});return`{
${a.join("\n")}
}`},"glassNavTuningStyle",0,function(e){return{"--launch-nav-blur":`${e.glassNavBlurPx}px`,"--launch-nav-saturate":e.glassNavSaturate,"--launch-nav-brightness":e.glassNavBrightness,"--launch-nav-fill-opacity":e.glassNavFillOpacity,"--launch-nav-border-opacity":e.glassNavBorderOpacity,"--launch-nav-border-width":`${e.glassNavBorderWidthPx}px`,"--launch-nav-radius":`${e.glassNavRadiusPx}px`,"--launch-nav-shadow-outer-opacity":e.glassNavShadowOuterOpacity,"--launch-nav-shadow-outer-blur":`${e.glassNavShadowOuterBlurPx}px`,"--launch-nav-shadow-outer-y":`${e.glassNavShadowOuterYOffsetPx}px`,"--launch-nav-shadow-inner-opacity":e.glassNavShadowInnerOpacity,"--launch-nav-shadow-inner-size":`${e.glassNavShadowInnerSizePx}px`,"--launch-nav-min-height":`${e.glassNavMinHeightPx}px`,"--launch-nav-gap":`${e.glassNavGapPx}px`,"--launch-nav-padding-top":`${e.glassNavPaddingTopPx}px`,"--launch-nav-padding-right":`${e.glassNavPaddingRightPx}px`,"--launch-nav-padding-bottom":`${e.glassNavPaddingBottomPx}px`,"--launch-nav-padding-left":`${e.glassNavPaddingLeftPx}px`,"--launch-nav-top":`${e.glassNavTopPx}px`,"--launch-nav-max-width":`${e.glassNavMaxWidthPx}px`,"--launch-nav-transition-ms":`${e.glassNavTransitionMs}ms`,"--launch-nav-link-opacity":e.glassNavLinkOpacity,"--launch-nav-link-font-size":`${e.glassNavLinkFontSizePx}px`}},"landingTuningStyle",0,function(e){return{"--powerful-scene-enter-motion":(0,t.spring)(e.sceneSpringVisualDuration,e.sceneSpringBounce).toString()}},"textReneCtaTuningStyle",0,function(e){return{"--text-rene-radius":`${e.textReneRadiusPx}px`,"--text-rene-squircle":e.textReneSquircle,"--text-rene-outline-width":`${e.textReneOutlineWidthPx}px`,"--text-rene-light-outline-opacity":e.textReneLightOutlineOpacity,"--text-rene-light-shadow-opacity":e.textReneLightShadowOpacity,"--text-rene-light-shadow-blur":`${e.textReneLightShadowBlurPx}px`,"--text-rene-light-shadow-y":`${e.textReneLightShadowYOffsetPx}px`,"--text-rene-dark-outline-opacity":e.textReneDarkOutlineOpacity,"--text-rene-dark-shadow-opacity":e.textReneDarkShadowOpacity,"--text-rene-dark-shadow-blur":`${e.textReneDarkShadowBlurPx}px`,"--text-rene-dark-shadow-y":`${e.textReneDarkShadowYOffsetPx}px`,"--text-rene-telegram-outline-width":`${e.textReneTelegramOutlineWidthPx}px`,"--text-rene-telegram-outline-opacity":e.textReneTelegramOutlineOpacity}}])},59660,e=>{"use strict";var t=e.i(43476),a=e.i(71645),i=e.i(93698);let r=(0,a.createContext)(null);e.s(["LandingTuningProvider",0,function({children:e}){let[n,o]=(0,a.useState)(i.DEFAULT_LANDING_TUNING),s=(0,a.useMemo)(()=>({tuning:n,setTuning:o}),[n]);return(0,t.jsx)(r.Provider,{value:s,children:e})},"useLandingTuning",0,function(){let e=(0,a.useContext)(r);if(!e)throw Error("useLandingTuning must be used within LandingTuningProvider");return e}])},68070,e=>{"use strict";e.s(["USE_INTERNAL_LANDING_SCROLL_CONTAINER",0,!1,"getLandingIntersectionRoot",0,function(e){return null},"isLandingAtTop",0,function(e){return e<=0}])},45248,e=>{"use strict";let t;var a=e.i(71645),i=e.i(94892),r=e.i(4380),n=e.i(27897),o=e.i(59428),s=e.i(48845);function l(){try{return t??=window.crypto.randomUUID()}catch{return}}let u=r.clawlyWebSignupUrl||("production"===r.clawlySiteEnvironment?"https://app.rene.co/signup":"https://app.rene.build/signup"),c=(0,a.createContext)("");e.s(["TextReneAttributionProvider",0,function({search:e,children:t}){return(0,a.createElement)(c.Provider,{value:e},t)},"useTextReneExperiment",0,function(e){let t=(0,s.textReneAssignment)(),h=(0,a.useContext)(c),[d,g]=(0,a.useState)(h),[f,p]=(0,a.useState)(),[m,v]=(0,a.useState)(void 0);(0,a.useEffect)(()=>{let e=!0,t=()=>{g(window.location.search),p(l()),(0,o.isClawlyMetaAdEntry)(window.location.search,r.clawlyMetaAdsEnabled)&&(0,n.loadClawlyMetaHandoff)(u).then(t=>{e&&v(t)})};return t(),window.addEventListener("popstate",t),()=>{e=!1,window.removeEventListener("popstate",t)}},[]);let x=(t,a=d,i=f)=>(0,s.textReneEntryUrl)({signupUrl:u,search:a,channel:t,surface:e,entryId:i,metaEnabled:r.clawlyMetaAdsEnabled,handoff:m});return{variant:t,href:e=>x(e),activate(a){let r=l(),n=(0,s.textReneExposure)({variant:t,channel:a,surface:e,entryId:r,search:window.location.search});return n&&(0,i.dispatchMarketingEvent)(window,"marketing.text_rene_entry_started",n),x(a,window.location.search,r)}}}])},46268,e=>{e.v({copy:"ClawlyWebSignupLink-module__HiUDaq__copy",entry:"ClawlyWebSignupLink-module__HiUDaq__entry",link:"ClawlyWebSignupLink-module__HiUDaq__link",panelEntry:"ClawlyWebSignupLink-module__HiUDaq__panelEntry"})},31294,e=>{"use strict";e.i(43476);var t=e.i(71645),a=e.i(27897),i=e.i(4380),r=e.i(59428);e.i(46268);var n=e.i(47167);function o(e,t,a=!1){if(!e)return e;try{let i=new URL(e);if(!["https://app.rene.build","https://app.rene.co"].includes(i.origin)||"/signup"!==i.pathname||i.username||i.password)return null;if(a||!function(e=n.default.env){return void 0!==e.VERCEL_ENV?"preview"===e.VERCEL_ENV||"development"===e.VERCEL_ENV:"development"===e.NODE_ENV||"test"===e.NODE_ENV}(t)||"https://app.rene.build"!==i.origin||i.hash)return e;let o=(0,r.buildClawlyWebSignupUrl)("https://app.rene.build/signup",i.search,"signup-page");return o?`/signup${new URL(o).search}`:e}catch{return null}}let s="clawly:entry_preview_changed";function l(e,n="signup"){let[u,c]=(0,t.useState)({href:null,isOthers:!1,isMetaAd:!1,debugEnabled:!1});return(0,t.useEffect)(()=>{let t=!0,l=0,u=()=>{let s=++l,{hostname:u,search:h}=window.location,d=(0,r.readClawlyRouteOverride)(u,h,i.clawlySiteEnvironment),g=(0,r.isClawlyMetaAdEntry)(h,i.clawlyMetaAdsEnabled);c({href:"login"===n?(0,r.buildClawlyWebLoginUrl)(i.clawlyWebSignupUrl,h,e,i.clawlyMetaAdsEnabled):o((0,r.buildClawlyMetaWebSignupUrl)(i.clawlyWebSignupUrl,h,e,i.clawlyMetaAdsEnabled),{VERCEL_ENV:i.clawlySiteEnvironment},g),isOthers:(0,r.canShowClawlyWebSignup)(navigator,d),isMetaAd:g,debugEnabled:(0,r.isClawlyRouteOverrideAllowed)(u,i.clawlySiteEnvironment)}),g&&(0,a.loadClawlyMetaHandoff)(i.clawlyWebSignupUrl).then(a=>{t&&s===l&&c(t=>({...t,href:"login"===n?(0,r.buildClawlyWebLoginUrl)(i.clawlyWebSignupUrl,h,e,!0,a):(0,r.buildClawlyMetaWebSignupUrl)(i.clawlyWebSignupUrl,h,e,!0,a)}))})};return u(),window.addEventListener("popstate",u),window.addEventListener(s,u),()=>{t=!1,window.removeEventListener("popstate",u),window.removeEventListener(s,u)}},[e,n]),u}e.s(["CLAWLY_ENTRY_PREVIEW_EVENT",0,s,"trackClawlyWebLoginClick",0,function(e){let t=(0,r.buildClawlyWebLoginEvent)(e,!!(0,i.buildClawlyMessagesUrl)());window.dispatchEvent(new CustomEvent("clawly:say_hi_entry",{detail:t})),window.dataLayer?.push(t)},"trackClawlyWebSignupClick",0,function(e){let t=(0,r.buildClawlyWebSignupEvent)(e,!!(0,i.buildClawlyMessagesUrl)());window.dispatchEvent(new CustomEvent("clawly:say_hi_entry",{detail:t})),window.dataLayer?.push(t)},"useClawlyEntryState",0,l,"useClawlyTelegramUrl",0,function(){let{href:e,isMetaAd:t}=l("telegram-entry"),a=e?new URL(e,"https://rene.build"):null;return o((0,i.buildClawlyTelegramUrl)({search:a?`${a.search}&${a.hash.slice(1)}`:""}),{VERCEL_ENV:i.clawlySiteEnvironment},t)}],31294)},4645,e=>{e.v({actions:"SayHiToClawlyEntry-module__WdHOCa__actions",button:"SayHiToClawlyEntry-module__WdHOCa__button",buttonIcon:"SayHiToClawlyEntry-module__WdHOCa__buttonIcon",channel:"SayHiToClawlyEntry-module__WdHOCa__channel",channelActions:"SayHiToClawlyEntry-module__WdHOCa__channelActions",channels:"SayHiToClawlyEntry-module__WdHOCa__channels",channelsLead:"SayHiToClawlyEntry-module__WdHOCa__channelsLead",close:"SayHiToClawlyEntry-module__WdHOCa__close",copy:"SayHiToClawlyEntry-module__WdHOCa__copy",copyState:"SayHiToClawlyEntry-module__WdHOCa__copyState",entry:"SayHiToClawlyEntry-module__WdHOCa__entry",panel:"SayHiToClawlyEntry-module__WdHOCa__panel",panelQr:"SayHiToClawlyEntry-module__WdHOCa__panelQr",qr:"SayHiToClawlyEntry-module__WdHOCa__qr",qrClose:"SayHiToClawlyEntry-module__WdHOCa__qrClose",qrTextLine:"SayHiToClawlyEntry-module__WdHOCa__qrTextLine",secondary:"SayHiToClawlyEntry-module__WdHOCa__secondary",title:"SayHiToClawlyEntry-module__WdHOCa__title"})},90192,e=>{"use strict";var t=e.i(43476),a=e.i(45248),i=e.i(4645);e.s(["SayHiToClawlyEntry",0,function({surface:e,className:r,label:n="Say hi to Rene",leadingIconSrc:o,leadingIconClassName:s,disabled:l=!1,buttonRef:u}){let c=(0,a.useTextReneExperiment)(e);return(0,t.jsx)("div",{className:`say-hi-entry ${i.default.entry}`,"data-say-hi-route":"login-door","data-say-hi-surface":e,"data-say-hi-panel":"none","data-entry-variant":c.variant,"data-say-hi-disabled":l?"true":void 0,children:(0,t.jsxs)("button",{ref:u,className:`${r} say-hi-entry-button ${i.default.button}`,type:"button",disabled:l,"aria-disabled":l?"true":void 0,onClick:()=>{let t={event:"say_hi_to_clawly_open_login",action:"open_login",surface:e,route:"login-door",channel:"messages",hasMessageUrl:!0};window.dispatchEvent(new CustomEvent("clawly:say_hi_entry",{detail:t})),window.dataLayer?.push(t);let a=c.activate("messages");a&&window.location.assign(a)},children:[o?(0,t.jsx)("img",{src:o,className:`say-hi-entry-button-icon ${i.default.buttonIcon} ${s??""}`,alt:"","aria-hidden":"true",decoding:"async"}):null,(0,t.jsx)("span",{className:"hero-classic-text-button-label",children:n})]})})}])},3146,61879,87913,e=>{"use strict";let t={src:e.i(33920).default,width:360,height:360,blurWidth:8,blurHeight:8,blurDataURL:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAABC0lEQVR42i3GTUvCYBwA8OerePAY0aGT54g6BGHwdKiLN9sWxtBVUEQUvbEILJVerEtU1DX6AFKbOGmTEHpBB7UG+UAtp86X8XebHn7wQ6r15U9aV2fL5n5+0eQV15LJ57nGUZq1Cn6Uql0fTxHGpn7XgK+mPe4nCW1HzMMTFCU7Ikf2oNz+hLrd8JScxyq7MF9Zz6LI94Z0azyA3voBvdnn/ObvHsLaqoTC6op0oJ9D7r8AOUPpcc5rpxAqcRIKvcUEXGQgpV3ChXbn2VITMCLPwOzrgojwO5UYEsY7w8IEBLJBCIhBGHwcg4Gn0U60vJ1Ec4T14SIdxzKdwTIluKYVJsN+bMafjRdfF+SutqkKxasxAAAAAElFTkSuQmCC"};e.s(["default",0,t],3146);let a={src:e.i(74053).default,width:2260,height:1250,blurWidth:8,blurHeight:4,blurDataURL:"data:image/webp;base64,UklGRvoAAABXRUJQVlA4TO4AAAAvB8AAEM1VICICHgiwCQAAAIAvSAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQoCiUoMPrgR4AAMADwbYBAAAAOP+86QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIArDwTbBgAAAOD8+28DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANPFAQE4AAAAAzv8CBg4AAAAgAAgADAAAAAAAAGA8AAAAAAAAAAAAAQAAAACA5YovkGu8QwRCjPDiXvgxtHsMJJ8ksEEcH1ulpLpFEfmQT1U8tTpl/GVuaTvyjsRQ9qkW"};e.s(["default",0,a],61879);let i={src:e.i(12154).default,width:2048,height:647,blurWidth:8,blurHeight:3,blurDataURL:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAADCAYAAACuyE5IAAAAaElEQVR42hXJsQqFIBhAYad7zRAfIKKWROynwTAQFaQEwaVdH8H338PhcIYPCSHmlNIJAKtSamOMjZTSgRDyxxj/kDFGhhAOa+3eWntLKXet9ek55wBprbn3HjjnU3/O+eoQY1RSyuUDZ6ATVjOM/rIAAAAASUVORK5CYII="};e.s(["default",0,i],87913)},49653,e=>{e.v({adChoices:"SiteChrome-module__i3hX7a__adChoices",footerBrandline:"SiteChrome-module__i3hX7a__footerBrandline",footerCopyright:"SiteChrome-module__i3hX7a__footerCopyright",footerInner:"SiteChrome-module__i3hX7a__footerInner",footerLegalBreak:"SiteChrome-module__i3hX7a__footerLegalBreak",footerLegalLinks:"SiteChrome-module__i3hX7a__footerLegalLinks",footerLegalSocialLink:"SiteChrome-module__i3hX7a__footerLegalSocialLink",footerMeta:"SiteChrome-module__i3hX7a__footerMeta",footerPond:"SiteChrome-module__i3hX7a__footerPond",footerSection:"SiteChrome-module__i3hX7a__footerSection",footerSlogan:"SiteChrome-module__i3hX7a__footerSlogan",footerTopline:"SiteChrome-module__i3hX7a__footerTopline",globalLiquidGlassDefs:"SiteChrome-module__i3hX7a__globalLiquidGlassDefs",header:"SiteChrome-module__i3hX7a__header",headerActionButton:"SiteChrome-module__i3hX7a__headerActionButton",headerActionSignup:"SiteChrome-module__i3hX7a__headerActionSignup",headerActionSignupIcon:"SiteChrome-module__i3hX7a__headerActionSignupIcon",headerActions:"SiteChrome-module__i3hX7a__headerActions",headerInner:"SiteChrome-module__i3hX7a__headerInner",headerLogo:"SiteChrome-module__i3hX7a__headerLogo",headerLogoWordmark:"SiteChrome-module__i3hX7a__headerLogoWordmark",signupLink:"SiteChrome-module__i3hX7a__signupLink",subpageChrome:"SiteChrome-module__i3hX7a__subpageChrome",water:"SiteChrome-module__i3hX7a__water",waterStage:"SiteChrome-module__i3hX7a__waterStage"})},92504,e=>{"use strict";var t=e.i(43476),a=e.i(18566),i=e.i(95626),r=e.i(39725),n=e.i(69818),o=e.i(71645),s=e.i(3146),l=e.i(61879),u=e.i(87913),c=e.i(93698),h=e.i(59660),d=e.i(90192),g=e.i(68070),f=e.i(49653),p=e.i(31294);let m=u.default.src,v=l.default.src;function x(e,t){let a=Math.round(255*Math.min(1,Math.max(0,t))).toString(16).padStart(2,"0");return`${e}${a}`}function _(){return(0,t.jsx)("svg",{className:`global-liquid-glass-defs ${f.default.globalLiquidGlassDefs}`,"aria-hidden":"true",focusable:"false",children:(0,t.jsxs)("filter",{id:"global-header-liquid-glass-distortion",children:[(0,t.jsx)("feTurbulence",{type:"fractalNoise",baseFrequency:"0.012 0.075",numOctaves:"2",seed:"7",result:"liquidNoise"}),(0,t.jsx)("feGaussianBlur",{in:"liquidNoise",stdDeviation:"1.6",result:"softLiquidNoise"}),(0,t.jsx)("feDisplacementMap",{in:"SourceGraphic",in2:"softLiquidNoise",scale:"17",xChannelSelector:"R",yChannelSelector:"G"})]})})}function y(){let{tuning:e}=(0,h.useLandingTuning)(),a=(0,c.footerWaterShaderParams)(e),i=(0,o.useRef)(null),[r,s]=(0,o.useState)(!1);return(0,o.useEffect)(()=>{if(r)return;let e=i.current;if(!e||"u"<typeof IntersectionObserver)return void s(!0);let t=(0,g.getLandingIntersectionRoot)(e),a=`${Math.round(t?.clientHeight??window.innerHeight)}px 0px`,n=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(s(!0),n.disconnect())},{root:t,rootMargin:a,threshold:0});return n.observe(e),()=>{n.disconnect()}},[r]),(0,t.jsx)("div",{ref:i,className:`rene-download-cta-water-stage ${f.default.waterStage}`,"aria-hidden":"true",children:r?(0,t.jsx)("div",{className:`rene-download-cta-water ${f.default.water}`,style:{width:"89%",bottom:"12%"},children:(0,t.jsx)(n.Water,{speed:a.speed,size:a.size,highlights:a.highlights,layering:a.layering,edges:a.edges,waves:a.waves,caustic:a.caustic,image:m,scale:1,fit:"contain",colorBack:x("#000000",0),colorHighlight:x("#000000",0),style:{width:"100%",height:"100%",mixBlendMode:"overlay",opacity:1}})}):null})}function w(){return(0,t.jsx)("img",{className:`rene-footer-pond ${f.default.footerPond}`,src:v,alt:"",width:2260,height:1250,"aria-hidden":!0,decoding:"async",loading:"lazy"})}function A({progress:e,logoProgress:a,controlsOpen:i,isScrolled:r=!1,showLogo:n=!0,showActions:o=!0,onLogoClick:l,logoHref:u="#"}){let c=l?void 0:"brand_home",{href:h}=(0,p.useClawlyEntryState)("site-header");return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(_,{}),(0,t.jsx)("header",{className:`global-header ${f.default.header} ${r?"global-header-scrolled":""}`,style:{pointerEvents:e>.96?"auto":"none",transform:`translateY(${-((1-e)*6)}px)`},children:(0,t.jsxs)("div",{className:`global-header-inner ${f.default.headerInner}`,children:[n?(0,t.jsx)("a",{className:`header-logo ${f.default.headerLogo}`,href:u,"aria-label":"Rene home","data-marker":"silver-cactus-river","data-marketing-nav":c,"data-marketing-nav-surface":c?"site-header":void 0,"aria-expanded":l?i:void 0,onClick:e=>{l&&(e.preventDefault(),l())},style:{opacity:a},children:(0,t.jsx)("span",{className:`header-logo-wordmark ${f.default.headerLogoWordmark}`,"aria-hidden":"true",children:"Rene"})}):null,o?(0,t.jsxs)("div",{className:`header-actions ${f.default.headerActions}`,style:{opacity:e},children:[h?(0,t.jsx)("a",{className:f.default.signupLink,href:h,onClick:()=>(0,p.trackClawlyWebSignupClick)("site-header"),children:"Sign up"}):null,(0,t.jsx)(d.SayHiToClawlyEntry,{surface:"site-header",className:`header-action-button header-action-signup ${f.default.headerActionButton} ${f.default.headerActionSignup}`,label:"Text Rene",leadingIconSrc:s.default.src,leadingIconClassName:`header-action-signup-icon ${f.default.headerActionSignupIcon}`})]}):null]})})]})}function S({homeHrefPrefix:e="",onCopyrightClick:n,compact:o}){let s=(0,a.usePathname)(),l=!(0,r.isScenarioPath)(s??""),u=e.replace(/\/$/,""),c=(0,t.jsxs)("nav",{className:o?void 0:`rene-footer-legal-links ${f.default.footerLegalLinks}`,"aria-label":"Footer links","data-marketing-nav-surface":"site-footer",children:[(0,t.jsx)("a",{className:o?void 0:`rene-footer-legal-social-link ${f.default.footerLegalSocialLink}`,href:"https://x.com/rene_labs",target:"_blank",rel:"noopener noreferrer","aria-label":"Rene on X","data-marketing-nav":"social_x",children:"X"}),(0,t.jsx)("a",{href:`${u}/faq`,"data-marketing-nav":"faq_page",children:"FAQ"}),(0,t.jsx)("a",{href:"https://rene.co/support","data-marketing-nav":"support_page",children:"Support"}),(0,t.jsx)("a",{href:"https://rene.co/terms#agreement","data-marketing-nav":"company_site",children:"Company"}),!o&&(0,t.jsx)("span",{className:f.default.footerLegalBreak,"aria-hidden":"true"}),(0,t.jsx)("a",{href:"https://rene.co/privacy","data-marketing-nav":"privacy_page",children:"Privacy"}),(0,t.jsx)("a",{href:"https://rene.co/terms","data-marketing-nav":"terms_page",children:"Terms"}),l?(0,t.jsx)("button",{type:"button",className:o?void 0:f.default.adChoices,onClick:()=>window.dispatchEvent(new Event(i.SITE_ADS_CHOICES_EVENT)),children:"Ad choices"}):null]});return o?(0,t.jsxs)("footer",{className:o.className,"aria-label":"Footer",children:[o.brand,c,(0,t.jsxs)("small",{children:["Rene is operated by Rene Labs LLC.",(0,t.jsx)("br",{}),"© 2026 Rene Labs LLC"]})]}):(0,t.jsxs)("footer",{className:`rene-footer-section snap-page ${f.default.footerSection}`,"aria-label":"Footer",children:[(0,t.jsx)(w,{}),(0,t.jsx)(y,{}),(0,t.jsxs)("div",{className:`rene-footer-inner ${f.default.footerInner}`,children:[(0,t.jsx)("div",{className:`rene-footer-topline ${f.default.footerTopline}`,children:(0,t.jsx)("div",{className:`rene-footer-brandline ${f.default.footerBrandline}`,children:(0,t.jsx)("p",{className:`rene-footer-slogan ${f.default.footerSlogan}`,children:"The best contact in your phone."})})}),(0,t.jsxs)("div",{className:`rene-footer-meta ${f.default.footerMeta}`,children:[(0,t.jsxs)("p",{className:`rene-footer-copyright ${f.default.footerCopyright}`,onClick:n,children:["Rene is operated by Rene Labs LLC.",(0,t.jsx)("br",{}),"© 2026 Rene Labs LLC"]}),c]})]})]})}e.s(["GlobalHeader",0,A,"ReneFooterSection",0,S,"SiteFooter",0,function(){return(0,t.jsx)("div",{className:`${f.default.subpageChrome} landing-experience-v2`,children:(0,t.jsx)(h.LandingTuningProvider,{children:(0,t.jsx)(S,{homeHrefPrefix:"/"})})})},"SiteHeader",0,function(){let e=(0,o.useRef)(null),a=(0,o.useRef)(!1),[i,r]=(0,o.useState)(!1);return(0,o.useEffect)(()=>{let t=e.current,i=t?.parentElement;if(!i||"function"!=typeof i.addEventListener)return;let n=0,o=()=>{n=0;let e=i.scrollTop>18;e!==a.current&&(a.current=e,r(e))},s=()=>{n||(n=window.requestAnimationFrame(o))};return o(),i.addEventListener("scroll",s,{passive:!0}),()=>{i.removeEventListener("scroll",s),n&&window.cancelAnimationFrame(n)}},[]),(0,t.jsx)("div",{ref:e,className:`${f.default.subpageChrome} landing-experience-v2`,children:(0,t.jsx)(A,{progress:1,logoProgress:1,controlsOpen:!1,isScrolled:i,logoHref:"/"})})}])}]);