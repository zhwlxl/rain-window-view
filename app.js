/**
 * Rainy Window View - 雨窗
 * 一个沉浸式的窗景体验网站
 */

// ============================================
// 配置数据
// ============================================

const locations = [
    {
        id: 'tokyo',
        name: '东京',
        area: '涩谷',
        country: '日本',
        timezone: 'Asia/Tokyo',
        image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1920&q=80',
        thumb: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&q=60',
        sounds: { rain: 0.8, city: 0.3, nature: 0 },
        weather: 'rain'
    },
    {
        id: 'london',
        name: '伦敦',
        area: '切尔西',
        country: '英国',
        timezone: 'Europe/London',
        image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1920&q=80',
        thumb: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&q=60',
        sounds: { rain: 0.9, city: 0.2, nature: 0.1 },
        weather: 'rain'
    },
    {
        id: 'seattle',
        name: '西雅图',
        area: '国会山',
        country: '美国',
        timezone: 'America/Los_Angeles',
        image: 'https://images.unsplash.com/photo-1502175353174-a7a70e73b362?w=1920&q=80',
        thumb: 'https://images.unsplash.com/photo-1502175353174-a7a70e73b362?w=400&q=60',
        sounds: { rain: 0.85, city: 0.25, nature: 0.15 },
        weather: 'rain'
    },
    {
        id: 'santorini',
        name: '圣托里尼',
        area: '伊亚',
        country: '希腊',
        timezone: 'Europe/Athens',
        image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1920&q=80',
        thumb: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400&q=60',
        sounds: { rain: 0.3, city: 0.1, nature: 0.6, wind: 0.4 },
        weather: 'clear'
    },
    {
        id: 'reykjavik',
        name: '雷克雅未克',
        area: '市中心',
        country: '冰岛',
        timezone: 'Atlantic/Reykjavik',
        image: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?w=1920&q=80',
        thumb: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?w=400&q=60',
        sounds: { rain: 0.4, snow: 0.5, wind: 0.7, nature: 0.2 },
        weather: 'snow'
    },
    {
        id: 'kyoto',
        name: '京都',
        area: '祇园',
        country: '日本',
        timezone: 'Asia/Tokyo',
        image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1920&q=80',
        thumb: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&q=60',
        sounds: { rain: 0.7, city: 0.1, nature: 0.5 },
        weather: 'rain'
    },
    {
        id: 'paris',
        name: '巴黎',
        area: '蒙马特',
        country: '法国',
        timezone: 'Europe/Paris',
        image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1920&q=80',
        thumb: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&q=60',
        sounds: { rain: 0.6, city: 0.4, nature: 0.1 },
        weather: 'rain'
    },
    {
        id: 'newyork',
        name: '纽约',
        area: '布鲁克林',
        country: '美国',
        timezone: 'America/New_York',
        image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1920&q=80',
        thumb: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&q=60',
        sounds: { rain: 0.75, city: 0.5, nature: 0 },
        weather: 'rain'
    },
    {
        id: 'switzerland',
        name: '阿尔卑斯',
        area: '因特拉肯',
        country: '瑞士',
        timezone: 'Europe/Zurich',
        image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1920&q=80',
        thumb: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400&q=60',
        sounds: { rain: 0.2, snow: 0.8, wind: 0.5, nature: 0.3 },
        weather: 'snow'
    },
    {
        id: 'amsterdam',
        name: '阿姆斯特丹',
        area: ' Jordaan',
        country: '荷兰',
        timezone: 'Europe/Amsterdam',
        image: 'https://images.unsplash.com/photo-1512470876302-972faa2aa9a2?w=1920&q=80',
        thumb: 'https://images.unsplash.com/photo-1512470876302-972faa2aa9a2?w=400&q=60',
        sounds: { rain: 0.8, city: 0.3, nature: 0.2 },
        weather: 'rain'
    },
    {
        id: 'shanghai',
        name: '上海',
        area: '外滩',
        country: '中国',
        timezone: 'Asia/Shanghai',
        image: 'https://images.unsplash.com/photo-1548919973-5cef591cdbc9?w=1920&q=80',
        thumb: 'https://images.unsplash.com/photo-1548919973-5cef591cdbc9?w=400&q=60',
        sounds: { rain: 0.7, city: 0.5, nature: 0.1 },
        weather: 'rain'
    },
    {
        id: 'sydney',
        name: '悉尼',
        area: '环形码头',
        country: '澳大利亚',
        timezone: 'Australia/Sydney',
        image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=1920&q=80',
        thumb: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=400&q=60',
        sounds: { rain: 0.5, city: 0.3, nature: 0.4, wind: 0.3 },
        weather: 'mixed'
    }
];

// ============================================
// 状态管理
// ============================================

const state = {
    currentLocation: locations[0],
    weatherType: 'rain',
    intensity: 5,
    windSpeed: 3,
    thunderEnabled: false,
    audioEnabled: false,
    audioContext: null,
    activeSounds: {},
    particles: [],
    dropsOnGlass: [],
    snowOnGlass: [],
    lastThunderTime: 0,
    isChangingLocation: false
};

// ============================================
// DOM 元素
// ============================================

const elements = {
    windowView: document.getElementById('windowView'),
    weatherCanvas: document.getElementById('weatherCanvas'),
    fogLayer: document.getElementById('fogLayer'),
    lightning: document.getElementById('lightning'),
    menuBtn: document.getElementById('menuBtn'),
    locationBtn: document.getElementById('locationBtn'),
    locationLabel: document.getElementById('locationLabel'),
    audioBtn: document.getElementById('audioBtn'),
    audioIconOn: document.getElementById('audioIconOn'),
    audioIconOff: document.getElementById('audioIconOff'),
    settingsPanel: document.getElementById('settingsPanel'),
    locationsPanel: document.getElementById('locationsPanel'),
    closeSettings: document.getElementById('closeSettings'),
    closeLocations: document.getElementById('closeLocations'),
    locationsGrid: document.getElementById('locationsGrid'),
    loader: document.getElementById('loader'),
    locationName: document.getElementById('locationName'),
    timeDisplay: document.getElementById('timeDisplay'),
    weatherDesc: document.getElementById('weatherDesc'),
    intensitySlider: document.getElementById('intensitySlider'),
    windSlider: document.getElementById('windSlider'),
    thunderCheckbox: document.getElementById('thunderCheckbox'),
    weatherBtns: document.querySelectorAll('.weather-btn')
};

const canvas = elements.weatherCanvas;
const ctx = canvas.getContext('2d');

// ============================================
// 初始化
// ============================================

function init() {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    setupEventListeners();
    renderLocationsGrid();
    loadLocation(locations[0]);
    
    requestAnimationFrame(animate);
    updateTime();
    setInterval(updateTime, 1000);
}

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

// ============================================
// 事件监听
// ============================================

function setupEventListeners() {
    // 控制按钮
    elements.menuBtn.addEventListener('click', () => togglePanel('settings'));
    elements.locationBtn.addEventListener('click', () => togglePanel('locations'));
    elements.audioBtn.addEventListener('click', toggleAudio);
    
    // 关闭按钮
    elements.closeSettings.addEventListener('click', () => togglePanel('settings', false));
    elements.closeLocations.addEventListener('click', () => togglePanel('locations', false));
    
    // 天气类型选择
    elements.weatherBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            elements.weatherBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.weatherType = btn.dataset.weather;
            clearParticles();
            updateWeatherDesc();
        });
    });
    
    // 滑块
    elements.intensitySlider.addEventListener('input', (e) => {
        state.intensity = parseInt(e.target.value);
    });
    
    elements.windSlider.addEventListener('input', (e) => {
        state.windSpeed = parseInt(e.target.value);
    });
    
    elements.thunderCheckbox.addEventListener('change', (e) => {
        state.thunderEnabled = e.target.checked;
    });
    
    // 点击外部关闭面板
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.controls') && !e.target.closest('.settings-panel') && !e.target.closest('.locations-panel')) {
            togglePanel('settings', false);
            togglePanel('locations', false);
        }
    });
}

function togglePanel(type, show = null) {
    const panel = type === 'settings' ? elements.settingsPanel : elements.locationsPanel;
    const otherPanel = type === 'settings' ? elements.locationsPanel : elements.settingsPanel;
    
    otherPanel.classList.add('hidden');
    
    if (show === null) {
        panel.classList.toggle('hidden');
    } else if (show) {
        panel.classList.remove('hidden');
    } else {
        panel.classList.add('hidden');
    }
}

// ============================================
// 地点管理
// ============================================

function renderLocationsGrid() {
    elements.locationsGrid.innerHTML = locations.map(loc => `
        <div class="location-card ${loc.id === state.currentLocation.id ? 'active' : ''}" data-id="${loc.id}">
            <img src="${loc.thumb}" alt="${loc.name}" loading="lazy">
            <div class="location-card-overlay">
                <div class="location-card-name">${loc.name}</div>
                <div class="location-card-country">${loc.country}</div>
            </div>
        </div>
    `).join('');
    
    elements.locationsGrid.querySelectorAll('.location-card').forEach(card => {
        card.addEventListener('click', () => {
            const loc = locations.find(l => l.id === card.dataset.id);
            if (loc && loc.id !== state.currentLocation.id) {
                loadLocation(loc);
                togglePanel('locations', false);
            }
        });
    });
}

async function loadLocation(location) {
    if (state.isChangingLocation) return;
    state.isChangingLocation = true;
    
    elements.loader.classList.remove('hidden');
    elements.windowView.classList.add('changing');
    
    // 预加载图片
    const img = new Image();
    img.onload = () => {
        state.currentLocation = location;
        elements.windowView.style.backgroundImage = `url(${location.image})`;
        elements.windowView.classList.remove('changing');
        elements.loader.classList.add('hidden');
        
        // 更新UI
        elements.locationLabel.textContent = location.name;
        elements.locationName.textContent = `${location.name} · ${location.area}`;
        
        // 更新地点选中状态
        elements.locationsGrid.querySelectorAll('.location-card').forEach(card => {
            card.classList.toggle('active', card.dataset.id === location.id);
        });
        
        // 应用地点默认天气
        if (location.weather) {
            state.weatherType = location.weather;
            elements.weatherBtns.forEach(btn => {
                btn.classList.toggle('active', btn.dataset.weather === location.weather);
            });
        }
        
        updateWeatherDesc();
        clearParticles();
        state.isChangingLocation = false;
    };
    
    img.onerror = () => {
        elements.loader.classList.add('hidden');
        elements.windowView.classList.remove('changing');
        state.isChangingLocation = false;
    };
    
    img.src = location.image;
}

function updateWeatherDesc() {
    const descs = {
        rain: '小雨',
        snow: '飘雪',
        mixed: '雨夹雪',
        clear: '晴朗'
    };
    
    let desc = descs[state.weatherType] || '小雨';
    if (state.windSpeed > 6) desc += ' · 大风';
    if (state.thunderEnabled) desc += ' · 雷暴';
    
    elements.weatherDesc.textContent = desc;
}

function updateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('zh-CN', { 
        hour: '2-digit', 
        minute: '2-digit',
        timeZone: state.currentLocation.timezone
    });
    elements.timeDisplay.textContent = timeString;
}

// ============================================
// 粒子系统
// ============================================

class RainDrop {
    constructor() {
        this.reset();
    }
    
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = -20;
        this.length = 10 + Math.random() * 20;
        this.speed = 8 + Math.random() * 7 + state.intensity * 2;
        this.opacity = 0.3 + Math.random() * 0.4;
        this.width = 1 + Math.random() * 1.5;
    }
    
    update() {
        this.y += this.speed;
        this.x += (state.windSpeed - 5) * 0.5;
        
        if (this.y > canvas.height) {
            // 有一定概率在玻璃上留下水滴
            if (Math.random() < 0.1 && state.weatherType !== 'clear') {
                createDropOnGlass(this.x, canvas.height);
            }
            this.reset();
        }
    }
    
    draw() {
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x + (state.windSpeed - 5) * 0.3, this.y + this.length);
        ctx.strokeStyle = `rgba(174, 194, 224, ${this.opacity})`;
        ctx.lineWidth = this.width;
        ctx.lineCap = 'round';
        ctx.stroke();
    }
}

class SnowFlake {
    constructor() {
        this.reset();
    }
    
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = -10;
        this.size = 2 + Math.random() * 4;
        this.speedY = 1 + Math.random() * 2;
        this.speedX = (Math.random() - 0.5) * 2;
        this.opacity = 0.4 + Math.random() * 0.5;
        this.sway = Math.random() * Math.PI * 2;
        this.swaySpeed = 0.02 + Math.random() * 0.03;
    }
    
    update() {
        this.y += this.speedY;
        this.sway += this.swaySpeed;
        this.x += this.speedX + Math.sin(this.sway) * 0.5 + (state.windSpeed - 5) * 0.3;
        
        if (this.y > canvas.height) {
            if (Math.random() < 0.05) {
                createSnowOnGlass(this.x, canvas.height);
            }
            this.reset();
        }
    }
    
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.fill();
        
        // 雪花光晕
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity * 0.2})`;
        ctx.fill();
    }
}

function createDropOnGlass(x, y) {
    if (state.dropsOnGlass.length > 30) return;
    
    const drop = document.createElement('div');
    drop.className = 'raindrop';
    const size = 5 + Math.random() * 15;
    drop.style.width = `${size}px`;
    drop.style.height = `${size * 1.2}px`;
    drop.style.left = `${x}px`;
    drop.style.top = `${y - size}px`;
    drop.style.opacity = '0';
    
    elements.fogLayer.appendChild(drop);
    
    // 渐显
    setTimeout(() => {
        drop.style.transition = 'opacity 2s ease';
        drop.style.opacity = '0.5';
    }, 10);
    
    // 滑落
    setTimeout(() => {
        drop.style.transition = 'top 3s ease-in, opacity 1s ease';
        drop.style.top = `${canvas.height + 50}px`;
        drop.style.opacity = '0';
        setTimeout(() => drop.remove(), 3000);
    }, 3000 + Math.random() * 5000);
    
    state.dropsOnGlass.push(drop);
}

function createSnowOnGlass(x, y) {
    if (state.snowOnGlass.length > 20) return;
    
    const snow = document.createElement('div');
    snow.className = 'snow-on-glass';
    const size = 3 + Math.random() * 6;
    snow.style.width = `${size}px`;
    snow.style.height = `${size}px`;
    snow.style.left = `${Math.max(0, Math.min(canvas.width - size, x))}px`;
    snow.style.top = `${Math.max(0, Math.min(canvas.height - size, y - size))}px`;
    
    elements.fogLayer.appendChild(snow);
    state.snowOnGlass.push(snow);
    
    // 雪花慢慢融化消失
    setTimeout(() => {
        snow.style.transition = 'opacity 10s ease';
        snow.style.opacity = '0';
        setTimeout(() => {
            snow.remove();
            state.snowOnGlass = state.snowOnGlass.filter(s => s !== snow);
        }, 10000);
    }, 5000 + Math.random() * 10000);
}

function clearParticles() {
    state.particles = [];
    state.dropsOnGlass.forEach(d => d.remove());
    state.dropsOnGlass = [];
    state.snowOnGlass.forEach(s => s.remove());
    state.snowOnGlass = [];
}

function updateParticles() {
    const targetCount = state.weatherType === 'clear' ? 0 : state.intensity * 30;
    
    // 添加新粒子
    while (state.particles.length < targetCount) {
        if (state.weatherType === 'rain') {
            state.particles.push(new RainDrop());
        } else if (state.weatherType === 'snow') {
            state.particles.push(new SnowFlake());
        } else if (state.weatherType === 'mixed') {
            state.particles.push(Math.random() > 0.5 ? new RainDrop() : new SnowFlake());
        }
    }
    
    // 移除多余粒子
    if (state.particles.length > targetCount) {
        state.particles.splice(targetCount);
    }
    
    // 更新和绘制
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    state.particles.forEach(p => {
        p.update();
        p.draw();
    });
}

// ============================================
// 闪电效果
// ============================================

function updateThunder() {
    if (!state.thunderEnabled || state.weatherType === 'clear') return;
    
    const now = Date.now();
    if (now - state.lastThunderTime > 5000 + Math.random() * 15000) {
        triggerLightning();
        state.lastThunderTime = now;
    }
}

function triggerLightning() {
    elements.lightning.classList.add('active');
    
    // 播放雷声
    if (state.audioEnabled) {
        playThunderSound();
    }
    
    setTimeout(() => {
        elements.lightning.classList.remove('active');
    }, 100);
    
    // 可能闪烁多次
    if (Math.random() > 0.5) {
        setTimeout(() => {
            elements.lightning.classList.add('active');
            setTimeout(() => {
                elements.lightning.classList.remove('active');
            }, 80);
        }, 200);
    }
}

// ============================================
// 音频系统
// ============================================

function initAudio() {
    if (!state.audioContext) {
        state.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
}

async function toggleAudio() {
    if (!state.audioEnabled) {
        initAudio();
        if (state.audioContext.state === 'suspended') {
            await state.audioContext.resume();
        }
        state.audioEnabled = true;
        elements.audioIconOn.classList.remove('hidden');
        elements.audioIconOff.classList.add('hidden');
        startAmbientSounds();
    } else {
        state.audioEnabled = false;
        elements.audioIconOn.classList.add('hidden');
        elements.audioIconOff.classList.remove('hidden');
        stopAllSounds();
    }
}

function startAmbientSounds() {
    const sounds = state.currentLocation.sounds;
    
    if (state.weatherType === 'rain' || state.weatherType === 'mixed') {
        createRainSound(sounds.rain || 0.5);
    }
    if (state.weatherType === 'snow' || state.weatherType === 'mixed') {
        createWindSound(sounds.wind || 0.3);
    }
    if (sounds.city > 0) {
        createCitySound(sounds.city);
    }
    if (sounds.nature > 0) {
        createNatureSound(sounds.nature);
    }
}

function stopAllSounds() {
    Object.values(state.activeSounds).forEach(sound => {
        if (sound.gain) {
            sound.gain.gain.setTargetAtTime(0, state.audioContext.currentTime, 0.5);
        }
        setTimeout(() => {
            if (sound.source) sound.source.stop();
        }, 600);
    });
    state.activeSounds = {};
}

// 使用 Web Audio API 生成雨声
function createRainSound(volume) {
    const bufferSize = 2 * state.audioContext.sampleRate;
    const buffer = state.audioContext.createBuffer(1, bufferSize, state.audioContext.sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.5;
    }
    
    const source = state.audioContext.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    
    // 滤波器让声音更像雨声
    const filter = state.audioContext.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 800;
    
    const gain = state.audioContext.createGain();
    gain.gain.value = volume * 0.3;
    
    source.connect(filter);
    filter.connect(gain);
    gain.connect(state.audioContext.destination);
    
    source.start();
    state.activeSounds.rain = { source, gain };
}

// 生成风声
function createWindSound(volume) {
    const bufferSize = 2 * state.audioContext.sampleRate;
    const buffer = state.audioContext.createBuffer(1, bufferSize, state.audioContext.sampleRate);
    const data = buffer.getChannelData(0);
    
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + (0.02 * white)) / 1.02;
        lastOut = data[i];
        data[i] *= 3.5;
    }
    
    const source = state.audioContext.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    
    const filter = state.audioContext.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 400;
    filter.Q.value = 0.5;
    
    const gain = state.audioContext.createGain();
    gain.gain.value = volume * 0.2;
    
    source.connect(filter);
    filter.connect(gain);
    gain.connect(state.audioContext.destination);
    
    source.start();
    state.activeSounds.wind = { source, gain };
}

// 城市背景音（低频嗡鸣）
function createCitySound(volume) {
    const osc = state.audioContext.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = 60;
    
    const gain = state.audioContext.createGain();
    gain.gain.value = volume * 0.05;
    
    osc.connect(gain);
    gain.connect(state.audioContext.destination);
    
    osc.start();
    state.activeSounds.city = { source: osc, gain };
}

// 自然声音（简单的粉噪）
function createNatureSound(volume) {
    const bufferSize = 2 * state.audioContext.sampleRate;
    const buffer = state.audioContext.createBuffer(1, bufferSize, state.audioContext.sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.3;
    }
    
    const source = state.audioContext.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    
    const filter = state.audioContext.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 200;
    
    const gain = state.audioContext.createGain();
    gain.gain.value = volume * 0.15;
    
    source.connect(filter);
    filter.connect(gain);
    gain.connect(state.audioContext.destination);
    
    source.start();
    state.activeSounds.nature = { source, gain };
}

// 雷声
function playThunderSound() {
    const bufferSize = state.audioContext.sampleRate * 3;
    const buffer = state.audioContext.createBuffer(1, bufferSize, state.audioContext.sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (state.audioContext.sampleRate * 0.5));
    }
    
    const source = state.audioContext.createBufferSource();
    source.buffer = buffer;
    
    const filter = state.audioContext.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 200;
    
    const gain = state.audioContext.createGain();
    gain.gain.value = 0.4;
    
    source.connect(filter);
    filter.connect(gain);
    gain.connect(state.audioContext.destination);
    
    source.start();
}

// ============================================
// 动画循环
// ============================================

function animate() {
    updateParticles();
    updateThunder();
    requestAnimationFrame(animate);
}

// ============================================
// 启动
// ============================================

document.addEventListener('DOMContentLoaded', init);
