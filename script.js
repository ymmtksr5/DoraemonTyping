// ==========================================
// ★ Supabase設定（あなたのプロジェクトの情報に書き換えてください）
// ==========================================
const SUPABASE_URL = ['https://', 'jjafwmgltnvggundmhvk', '.supabase.co'].join('');
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpqYWZ3bWdsdG52Z2d1bmRtaHZrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY3MjM3MjMsImV4cCI6MjExMjI5OTcyM30.3guB5HFmrwf9yXdbjW9YP1bjG2anU8aFbwuVSFJNpcY';

let supabaseClient = null;
if (window.supabase && SUPABASE_URL.startsWith('http')) {
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

// 難易度別の問題リスト（初級 → 中級 → 上級 → 超上級）
const wordListsByLevel = {
  // 1. 初級（0〜4問目）：2〜3文字の短い単語
  easy: [
    { jp: '時門', kana: 'じもん' },
    { jp: 'かかし', kana: 'かかし' },
    { jp: 'ロボ子', kana: 'ろぼこ' },
    { jp: '耳バン', kana: 'みみばん' },
    { jp: 'うそつ機', kana: 'うそつき' },
    { jp: 'スロー', kana: 'すろー' },
    { jp: 'やった木', kana: 'やったき' },
    { jp: 'ひい木', kana: 'ひいき' },
    { jp: '国旗', kana: 'こっき' },
    { jp: 'タヌ機', kana: 'たぬき' },
    { jp: '手ばり', kana: 'てばり' },
    { jp: 'あい棒', kana: 'あいぼう' },
    { jp: '悪魔ット', kana: 'あくまっと' },
  ],
  // 2. 中級（5〜9問目）：4〜6文字の単語
  normal: [
    { jp: 'タケコプター', kana: 'たけこぷたー' },
    { jp: 'どこでもドア', kana: 'どこでもどあ' },
    { jp: 'ミニドラ', kana: 'みにどら' },
    { jp: '空気砲', kana: 'くうきほう' },
    { jp: 'ネンドロン', kana: 'ねんどろん' },
    { jp: 'ネムレール', kana: 'ねむれーる' },
    { jp: 'タスケロン', kana: 'たすけろん' },
    { jp: '催眠機', kana: 'さいみんき' },
    { jp: 'アドベン茶', kana: 'あどべんちゃ' },
    { jp: '穴ほり機', kana: 'あなほりき' },
    { jp: 'アニマループ', kana: 'あにまるーぷ' },
    { jp: 'アニメばこ', kana: 'あにめばこ' },
    { jp: 'アベコンべ', kana: 'あべこんべ' },
    { jp: 'エーアイアイ', kana: 'えーあいあい' },
    { jp: '黄金バット', kana: 'おうごんばっと' },
    { jp: 'おかし牧草', kana: 'おかしぼくそう' },
    { jp: 'おくれカメラ', kana: 'おくれかめら' },
    { jp: 'お琴ロボ', kana: 'おことろぼ' },
    { jp: 'おたすけ帽', kana: 'おたすけぼう' },
    { jp: 'おだてジョーズ', kana: 'おだてじょーず' },
    { jp: 'うそ発見器', kana: 'うそはっけんき' },
    { jp: 'うわさのウチワ', kana: 'うわさのうちわ' },
    { jp: 'イエコプター', kana: 'いえこぷたー' },
    { jp: 'イマニ目玉', kana: 'いまにめだま' },
    { jp: 'イメージガム', kana: 'いめーじがむ' },
    { jp: 'うき水ガス', kana: 'うきみずがす' },
    { jp: 'かくれん棒', kana: 'かくれんぼう' },
    { jp: 'かぐやスカーフ', kana: 'かぐやすかーふ' },
    { jp: 'かげうつし機', kana: 'かげうつしき' },
    { jp: '気分コロン', kana: 'きぶんころん' },
  ],
  // 3. 上級（10〜14問目）：7〜10文字の少し長い単語
  hard: [
    { jp: '海水のもと', kana: 'かいすいのもと' },
    { jp: '石ころぼうし', kana: 'いしころぼうし' },
    { jp: '着せ替えカメラ', kana: 'きせかえかめら' },
    { jp: 'タイムふろしき', kana: 'たいむふろしき' },
    { jp: 'ほんやくこんにゃく', kana: 'ほんやくこんにゃく' },
    { jp: '通り抜けフープ', kana: 'とおりぬけふーぷ' },
    { jp: 'もしもボックス', kana: 'もしもぼっくす' },
    { jp: '四次元ポケット', kana: 'よじげんぽけっと' },
    { jp: 'スモールライト', kana: 'すもーるらいと' },
    { jp: 'あいあいパラソル', kana: 'あいあいぱらそる' },
    { jp: 'あいこグローブ', kana: 'あいこぐろーぶ' },
    { jp: 'あい手ストッパー', kana: 'あいてすとっぱー' },
    { jp: '悪運ダイヤ', kana: 'あくうんだいや' },
    { jp: '桃太郎印のきびだんご', kana: 'ももたろうじるしのきびだんご' },
    { jp: 'チクタクボンワッペン', kana: 'ちくたくぼんわっぺん' },
    { jp: 'チッポケット二次元カメラ', kana: 'ちっぽけっとにじげんかめら' },
    { jp: 'ぬいぐるみカメラとクルーム', kana: 'ぬいぐるみかめらとくるーむ' },
    { jp: 'ねがい七夕ロケット', kana: 'ねがいたなばたろけっと' },
    { jp: '地図世界入りこみ機', kana: 'ちずせかいはいりこみき' },
    { jp: 'タイムマシン', kana: 'たいむましん' },
    { jp: 'ムードもりあげ楽団', kana: 'むーどもりあげがくだん' },
    { jp: 'カムカムキャット', kana: 'かむかむきゃっと' },
    { jp: '透視台と透視シール', kana: 'とうしだいととうししーる' },
    { jp: '会いたいヒト回転寿司', kana: 'あいたいひとかいてんずし' },
  ],
  // 4. 超上級（15問目以降）：11文字以上の難関ロングワード
  expert: [
    { jp: '動物変身恩返しグスリ', kana: 'どうぶつへんしんおんがえしぐすり' },
    { jp: '宇宙完全大百科端末器', kana: 'うちゅうかんぜんだいひゃっかたんまつき' },
    { jp: '環境スクリーンとプロジェクター', kana: 'かんきょうすくりーんとぷろじぇくたー' },
    { jp: 'スペシャルロイヤルスーパーデラックスハウス', kana: 'すぺしゃるろいやるすーぱーでらっくすはうす' },
    { jp: 'ウルトラ・スペシャル・マイティ・ストロング・スーパーよろい', kana: 'うるとらすぺしゃるまいてぃすとろんぐすーぱーよろい' },
    { jp: '圧縮非常食三十食分詰め合わせ', kana: 'あっしゅくひじょうしょくさんじゅっしょくぶんつめあわせ' },
    { jp: '深海用海草胞子と魚の卵各種詰め合わせ', kana: 'しんかいようかいそうほうしとさかなのたまごかくしゅつめあわせ' },
    { jp: '船舶専用レーダー高性能ワールドタイプ', kana: 'せんぱくせんようれーだーこうせいのうわーるどたいぷ' },
    { jp: '驚音波発振式ネズミ・ゴキブリ・南京虫・家ダニ・シロアリ退治機', kana: 'きょうおんぱはっしんしきねずみごきぶりなんきんむしいえだにしろありたいじき' },
    { jp: 'アスレチックハウスアウトドアバージョン', kana: 'あすれちっくはうすあうとどあばーじょん' },
  ]
};

// --- 通常称号リスト（スコア条件） ---
const titlesList = [
  { id: 't1',  min: 0,     max: 100,       name: 'タイピング見習い',         rankClass: 'rank-gray',    reqText: '0 〜 100 pt' },
  { id: 't2',  min: 101,    max: 1000,       name: 'キーボード入門者',         rankClass: 'rank-green',   reqText: '101 〜 1,000 pt' },
  { id: 't3',  min: 1001,    max: 2000,      name: '初級タイピスト',         rankClass: 'rank-blue',    reqText: '1,001 〜 2,000 pt' },
  { id: 't4',  min: 2001,   max: 4000,      name: '中級タイピスト',       rankClass: 'rank-indigo',  reqText: '2,001 〜 4,000 pt' },
  { id: 't5',  min: 4001,   max: 6000,      name: '上級タイピスト',             rankClass: 'rank-purple',  reqText: '4,001 〜 6,000 pt' },
  { id: 't6',  min: 6001,   max: 8000,      name: 'タイピングマスター',         rankClass: 'rank-orange',  reqText: '6,001 〜 8,000 pt' },
  { id: 't7',  min: 8001,   max: 10000,     name: 'プロタイピスト',       rankClass: 'rank-red',     reqText: '8,001 〜 10,000 pt' },
  { id: 't8',  min: 10001,  max: 12000,     name: '電光石火タイピングマスター', rankClass: 'rank-silver',  reqText: '10,001 〜 12,000 pt' },
  { id: 't9',  min: 12001,  max: 14000,     name: '黄金の指を持つタイピスト',         rankClass: 'rank-gold',    reqText: '12,001 〜 14,000 pt' },
  { id: 't10', min: 14001,  max: 16000,     name: '烈火のタイピングマスター',       rankClass: 'rank-burn',    reqText: '14,001 〜 16,000 pt' },
  { id: 't11', min: 16001,  max: 18000,     name: '百熱のタイピングマスター',       rankClass: 'rank-Redburn',    reqText: '16,001 〜 18,000 pt' },
  { id: 't12', min: 18001,  max: 20000,     name: '紫電のタイピングマスター',       rankClass: 'rank-Elcpurple',    reqText: '18,001 〜 20,000 pt' },
  { id: 't13', min: 20001,  max: 25000,     name: '伝説のタイピング王',       rankClass: 'rank-legend',    reqText: '20,001 〜 25,000 pt' },
  { id: 't14', min: 25001,  max: 30000,    name: '次元を超えし神速',         rankClass: 'rank-rainbow', reqText: '25,001 〜 30,000 pt' },
  { id: 't15', min: 30001, max: Infinity, name: 'タイピングの創造神',       rankClass: 'rank-mythic',  reqText: '30,001 pt 〜' },
];

// --- 隠し称号リスト（未獲得時は一覧に非表示、獲得時のみ一番上に大きく表示） ---
const secretTitlesList = [
  {
    id: 's_nomiss',
    name: '真のタイピスト',
    rankClass: 'rank-secret-cyber',
    reqText: '【隠し条件】ミス0回 ＆ 10000文字以上入力してクリア',
    check: (stats) => stats.miss === 0 && stats.correctKeys >= 15000
  },
  {
    id: 's_lv20',
    name: '限界突破の超越者',
    rankClass: 'rank-secret-transcend',
    reqText: '【隠し条件】到達レベル Lv.99 以上を達成',
    check: (stats) => stats.level >= 99
  },
  {
    id: 's_miss30',
    name: '不屈のチャレンジャー',
    rankClass: 'rank-secret-fire',
    reqText: '【隠し条件】ミスを999回以上して最後まで完走',
    check: (stats) => stats.miss >= 999
  },
  {
    id: 's_zero',
    name: '静寂の観察者',
    rankClass: 'rank-secret-void',
    reqText: '【隠し条件】1文字も打たずに60秒間を見守る',
    check: (stats) => stats.score === 0 && stats.miss === 0
  }
];

const allTitles = secretTitlesList.concat(titlesList);

// ひらがな → 複数ローマ字パターンの対応辞書
const kanaMap = {
  'あ': ['a'], 'い': ['i'], 'う': ['u', 'wu'], 'え': ['e'], 'お': ['o'],
  'か': ['ka', 'ca'], 'き': ['ki'], 'く': ['ku', 'cu', 'qu'], 'け': ['ke'], 'こ': ['ko', 'co'],
  'さ': ['sa'], 'し': ['si', 'shi', 'ci'], 'す': ['su'], 'せ': ['se', 'ce'], 'そ': ['so'],
  'た': ['ta'], 'ち': ['ti', 'chi'], 'つ': ['tu', 'tsu'], 'て': ['te'], 'と': ['to'],
  'な': ['na'], 'に': ['ni'], 'ぬ': ['nu'], 'ね': ['ne'], 'の': ['no'],
  'は': ['ha'], 'ひ': ['hi'], 'ふ': ['hu', 'fu'], 'へ': ['he'], 'ほ': ['ho'],
  'ま': ['ma'], 'み': ['mi'], 'む': ['mu'], 'め': ['me'], 'も': ['mo'],
  'や': ['ya'], 'ゆ': ['yu'], 'よ': ['yo'],
  'ら': ['ra'], 'り': ['ri'], 'る': ['ru'], 'れ': ['re'], 'ろ': ['ro'],
  'わ': ['wa'], 'を': ['wo'], 'ん': ['nn'],
  'が': ['ga'], 'ぎ': ['gi'], 'ぐ': ['gu'], 'げ': ['ge'], 'ご': ['go'],
  'ざ': ['za'], 'じ': ['zi', 'ji'], 'ず': ['zu'], 'ぜ': ['ze'], 'ぞ': ['zo'],
  'だ': ['da'], 'ぢ': ['di'], 'づ': ['du'], 'で': ['de'], 'ど': ['do'],
  'ば': ['ba'], 'び': ['bi'], 'ぶ': ['bu'], 'べ': ['be'], 'ぼ': ['bo'],
  'ぱ': ['pa'], 'ぴ': ['pi'], 'ぷ': ['pu'], 'ぺ': ['pe'], 'ぽ': ['po'],
  'きゃ': ['kya'], 'きゅ': ['kyu'], 'きょ': ['kyo'],
  'しゃ': ['sya', 'sha'], 'しゅ': ['syu', 'shu'], 'しょ': ['syo', 'sho'],
  'ちゃ': ['tya', 'cha', 'cya'], 'ちゅ': ['tyu', 'chu', 'cyu'], 'ちょ': ['tyo', 'cho', 'cyo'],
  'にゃ': ['nya'], 'にゅ': ['nyu'], 'にょ': ['nyo'],
  'ひゃ': ['hya'], 'ひゅ': ['hyu'], 'ひょ': ['hyo'],
  'みゃ': ['mya'], 'みゅ': ['myu'], 'みょ': ['myo'],
  'りゃ': ['rya'], 'りゅ': ['ryu'], 'りょ': ['ryo'],
  'ぎゃ': ['gya'], 'ぎゅ': ['gyu'], 'ぎょ': ['gyo'],
  'じゃ': ['zya', 'ja', 'jya'], 'じゅ': ['zyu', 'ju', 'jyu'], 'じょ': ['zyo', 'jo', 'jyo'],
  'びゃ': ['bya'], 'びゅ': ['byu'], 'びょ': ['byo'],
  'ぴゃ': ['pya'], 'ぴゅ': ['pyu'], 'ぴょ': ['pyo'],
  'ふぁ': ['fa'], 'ふぃ': ['fi'], 'ふぇ': ['fe'], 'ふぉ': ['fo'],
  'ー': ['-'], 'てぃ': ['thi'], 'じぇ': ['je'],
};

// --- 効果音（Web Audio API）の設定 ---
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playCorrectSound() {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(880, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.05);
}

function playLevelUpSound() {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(1046.5, audioCtx.currentTime);
  osc.frequency.setValueAtTime(1318.5, audioCtx.currentTime + 0.07);
  gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.2);
}

function playWrongSound() {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(140, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.15);
}

// HTML要素の取得
const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const resultScreen = document.getElementById('result-screen');

const highScoreBadge = document.getElementById('high-score-badge');
const highScoreEl = document.getElementById('high-score');
const displayPlayerNameEl = document.getElementById('display-player-name');
const displayPlayerTagEl = document.getElementById('display-player-tag');
const displayEquippedTitleEl = document.getElementById('display-equipped-title');

const profileModal = document.getElementById('profile-modal');
const profileBtn = document.getElementById('profile-btn');
const saveProfileBtn = document.getElementById('save-profile-btn');
const playerNameInput = document.getElementById('player-name-input');
const playerTagSelect = document.getElementById('player-tag-select');
const equippedTitleSelect = document.getElementById('equipped-title-select');

const rankingModal = document.getElementById('ranking-modal');
const rankingBtn = document.getElementById('ranking-btn');
const closeRankingBtn = document.getElementById('close-ranking-btn');
const rankingListEl = document.getElementById('ranking-list');
const rankingStatusEl = document.getElementById('ranking-status');

const titlesModal = document.getElementById('titles-modal');
const titleListBtn = document.getElementById('title-list-btn');
const closeTitlesBtn = document.getElementById('close-titles-btn');
const titlesGrid = document.getElementById('titles-grid');
const unlockedCountEl = document.getElementById('unlocked-count');
const totalTitlesCountEl = document.getElementById('total-titles-count');

const skinModal = document.getElementById('skin-modal');
const skinBtn = document.getElementById('skin-btn');
const closeSkinBtn = document.getElementById('close-skin-btn');
const themeSelect = document.getElementById('theme-select');
const fontSelect = document.getElementById('font-select');


const startBtn = document.getElementById('start-btn');
const retryBtn = document.getElementById('retry-btn');
const titleBtn = document.getElementById('title-btn');

const timerEl = document.getElementById('timer');
const scoreEl = document.getElementById('score');
const guideText = document.getElementById('guide-text');
const comboBadge = document.getElementById('combo-badge');

const jpWordEl = document.getElementById('japanese-word');
const typedEl = document.getElementById('typed');
const missCharEl = document.getElementById('miss-char');
const untypedEl = document.getElementById('untyped');

const levelNumEl = document.getElementById('level-num');
const multNumEl = document.getElementById('mult-num');
const expBarFillEl = document.getElementById('exp-bar-fill');

const finalScoreEl = document.getElementById('final-score');
const finalLevelEl = document.getElementById('final-level');
const missCountEl = document.getElementById('miss-count');
const newRecordMsg = document.getElementById('new-record-msg');

const secretResultBox = document.getElementById('secret-result-box');
const secretResultList = document.getElementById('secret-result-list');
const resultTitleNameEl = document.getElementById('result-title-name');
const newTitleBadgeEl = document.getElementById('new-title-badge');
// --- プレイヤーIDと保存データの初期化 ---
let playerId = localStorage.getItem('typingPlayerId');
if (!playerId) {
playerId = 'player_' + Math.random().toString(36).substring(2, 11) + Date.now();
localStorage.setItem('typingPlayerId', playerId);
}
let playerName = localStorage.getItem('typingPlayerName') || 'ゲスト';
let playerTag = localStorage.getItem('typingPlayerTag') || ''; // 初期状態は空文字（非表示）
let highScore = Number(localStorage.getItem('typingHighScore')) || 0;

let currentTheme = localStorage.getItem('typingTheme') || 'theme-light';
let currentFont = localStorage.getItem('typingFont') || 'font-sans';
let unlockedTitles = JSON.parse(localStorage.getItem('typingUnlockedTitles')) || new Array();
if (!unlockedTitles.includes('t1')) {
unlockedTitles.push('t1');
}
let equippedTitleId = localStorage.getItem('typingEquippedTitleId') || 't1';

// タグ名から専用CSSクラス（グラデーション＆単色カラー）を取得する関数
function getTagClass(tagValue) {
  switch (tagValue) {
    // 1. 管理者限定・特別タグ（グラデーション）
    case '開発者':
      return ' tag-dev';
    case 'コンテンツクリエイター':
      return ' tag-creator';
    case '公認マスター':
      return ' tag-official';

    // 2. 特定のタグ（グラデーション）
    case '一万超えの猛者':
      return ' tag-gold';
    case '無敗の精密機械':
      return ' tag-cyber';
    case 'ガチ勢':
      return ' tag-grad-fire';
    case 'ノーミス狙い':
      return ' tag-grad-aqua';
    case 'ドーパミン中毒':
      return ' tag-dopamine-rainbow';
    case '滅':
      return ' tag-metu';
    // 3. その他のタグ（薄い赤・緑・青・紫・オレンジなどの単色）
    case '初心者':
      return ' tag-soft-green';
    case 'エンジョイ勢':
      return ' tag-soft-orange';
    case 'プログラマー':
      return ' tag-soft-purple';
    case '学生':
      return ' tag-soft-blue';
    case '社会人':
      return ' tag-soft-red';
    case '新入り':
      return ' tag-soft-green';
    case 'ロブロ民':
      return ' tag-soft-blue';
    case 'フォートナイト好き':
      return ' tag-soft-purple';
    case '秘密道具マニア':
      return ' tag-soft-blue';
    case 'たぬき':
      return ' tag-soft-blue';
    default:
      return ' tag-soft-red'; // 上記以外のタグにも薄い赤を適用
  }
}

highScoreEl.textContent = highScore.toLocaleString();
themeSelect.value = currentTheme;
fontSelect.value = currentFont;
applyDesignSettings();
updateProfileUI();
function getEquippedTitleObj() {
return allTitles.find(t => t.id === equippedTitleId) || titlesList.at(0);
}
function updateProfileUI() {
  displayPlayerNameEl.textContent = playerName;

  // タグが設定されているときだけ [タグ名] を専用エフェクト付きで表示
  if (playerTag && displayPlayerTagEl) {
    displayPlayerTagEl.textContent = '[' + playerTag + ']';
    displayPlayerTagEl.className = 'player-tag' + getTagClass(playerTag);
    displayPlayerTagEl.classList.remove('hidden');
  } else if (displayPlayerTagEl) {
    displayPlayerTagEl.textContent = '';
    displayPlayerTagEl.className = 'player-tag hidden';
  }

  const titleObj = getEquippedTitleObj();
  displayEquippedTitleEl.textContent = titleObj.name;
  displayEquippedTitleEl.className = 'equipped-title-text ' + titleObj.rankClass;
}

// ==========================================
// ★ Supabase への全データ同期（ハイスコア・称号・スキン・難易度）
// ==========================================
async function syncScoreToSupabase() {
  if (!supabaseClient) return;
  const titleObj = getEquippedTitleObj();

  const payload = {
    player_name: playerName,
    player_tag: playerTag,
    high_score: highScore,
    title_name: titleObj.name,
    title_class: titleObj.rankClass,
    unlocked_titles: unlockedTitles,
    equipped_title_id: equippedTitleId,
    theme: currentTheme,
    font: currentFont,
    solo_difficulty: soloDifficulty,
    updated_at: new Date().toISOString()
  };

  const checkRes = await supabaseClient
    .from('rankings')
    .select('player_id, high_score')
    .eq('player_id', playerId);

  if (checkRes.error) {
    console.error('ランキング確認エラー:', checkRes.error.message);
    return;
  }

  let saveRes;
  if (checkRes.data && checkRes.data.length > 0) {
    // サーバー側により高いスコアがある場合は高い方を維持
    const dbHigh = Number(checkRes.data[0].high_score) || 0;
    payload.high_score = Math.max(highScore, dbHigh);
    if (payload.high_score > highScore) {
      highScore = payload.high_score;
      localStorage.setItem('typingHighScore', highScore);
      if (highScoreEl) highScoreEl.textContent = highScore.toLocaleString();
    }

    saveRes = await supabaseClient
      .from('rankings')
      .update(payload)
      .eq('player_id', playerId);
  } else {
    saveRes = await supabaseClient
      .from('rankings')
      .insert({
        player_id: playerId,
        ...payload
      });
  }

  if (saveRes.error) {
    console.error('データ同期エラー:', saveRes.error.message);
  }
}


// 起動時にSupabaseからプレイヤーの全データを読み込んで反映する
async function loadPlayerDataFromSupabase() {
  if (!supabaseClient) return;

  const res = await supabaseClient
    .from('rankings')
    .select('*')
    .eq('player_id', playerId)
    .maybeSingle();

  if (res.error || !res.data) return;

  const row = res.data;

  if (row.player_name) {
    playerName = row.player_name;
    localStorage.setItem('typingPlayerName', playerName);
  }
  if (typeof row.player_tag === 'string') {
    playerTag = row.player_tag;
    localStorage.setItem('typingPlayerTag', playerTag);
  }
  if (Array.isArray(row.special_tags)) {
    localStorage.setItem('typingSpecialTags', JSON.stringify(row.special_tags));
  }
  if (typeof row.high_score === 'number' && row.high_score > highScore) {
    highScore = row.high_score;
    localStorage.setItem('typingHighScore', highScore);
    if (highScoreEl) highScoreEl.textContent = highScore.toLocaleString();
  }
  if (Array.isArray(row.unlocked_titles) && row.unlocked_titles.length > 0) {
    // ローカルとクラウドの獲得済み称号を統合（マージ）
    unlockedTitles = [...new Set([...unlockedTitles, ...row.unlocked_titles])];
    localStorage.setItem('typingUnlockedTitles', JSON.stringify(unlockedTitles));
  }
  if (row.equipped_title_id && unlockedTitles.includes(row.equipped_title_id)) {
    equippedTitleId = row.equipped_title_id;
    localStorage.setItem('typingEquippedTitleId', equippedTitleId);
  }
  if (row.theme) {
    currentTheme = row.theme;
    localStorage.setItem('typingTheme', currentTheme);
    if (themeSelect) themeSelect.value = currentTheme;
  }
  if (row.font) {
    currentFont = row.font;
    localStorage.setItem('typingFont', currentFont);
    if (fontSelect) fontSelect.value = currentFont;
  }
  if (row.solo_difficulty) {
    soloDifficulty = row.solo_difficulty;
    localStorage.setItem('typingSoloDifficulty', soloDifficulty);
    if (soloDifficultySelect) soloDifficultySelect.value = soloDifficulty;
  }

  applyDesignSettings();
  updateProfileUI();
}

// ページ読み込み時に自動同期を実行
loadPlayerDataFromSupabase();



async function fetchAndRenderRankings() {
  rankingListEl.innerHTML = '';
  if (!supabaseClient) {
    rankingStatusEl.textContent = '※ script.js に Supabase の URL とキーを設定するとランキングが動きます';
    return;
  }

  rankingStatusEl.textContent = 'ランキングを取得中...';

  const res = await supabaseClient
    .from('rankings')
    .select('*')
    .eq('is_hidden', false) // ← この1行を追加（非表示にされた人を一般ランキングから隠す）
    .order('high_score', { ascending: false })
    .limit(20);

  if (res.error) {
    rankingStatusEl.textContent = 'エラー詳細: ' + res.error.message;
    console.error(res.error);
    return;
  }

  const data = res.data;

  if (!data || data.length === 0) {
    rankingStatusEl.textContent = 'まだ記録がありません。最初の1位を目指そう！';
    return;
  }

  rankingStatusEl.textContent = '上位20名のハイスコアランキング';

  data.forEach((row, index) => {
    const rankNum = index + 1;
    const item = document.createElement('div');
    item.className = 'ranking-row' + (row.player_id === playerId ? ' is-me' : '');

    const posDiv = document.createElement('div');
    let topClass = '';
    if (rankNum === 1) topClass = ' top-1';
    else if (rankNum === 2) topClass = ' top-2';
    else if (rankNum === 3) topClass = ' top-3';
    posDiv.className = 'rank-pos' + topClass;
    posDiv.textContent = rankNum + '位';

    const infoDiv = document.createElement('div');
    infoDiv.className = 'rank-player-info';

    const nameRow = document.createElement('div');
    nameRow.className = 'rank-name-row';

    const nameDiv = document.createElement('span');
    nameDiv.className = 'rank-player-name';
    nameDiv.textContent = row.player_name + (row.player_id === playerId ? ' (あなた)' : '');
    nameRow.appendChild(nameDiv);

    // タグが設定されている場合のみ名前の右に専用エフェクト付きで表示
    if (row.player_tag) {
      const tagSpan = document.createElement('span');
      tagSpan.className = 'player-tag' + getTagClass(row.player_tag);
      tagSpan.textContent = '[' + row.player_tag + ']';
      nameRow.appendChild(tagSpan);
    }


    const titleDiv = document.createElement('div');
    titleDiv.className = 'rank-player-title ' + (row.title_class || 'rank-gray');
    titleDiv.textContent = row.title_name || 'タイピング見習い';

    infoDiv.appendChild(nameRow);
    infoDiv.appendChild(titleDiv);


    const scoreDiv = document.createElement('div');
    scoreDiv.className = 'rank-player-score';
    scoreDiv.textContent = Number(row.high_score).toLocaleString() + ' pt';

    item.appendChild(posDiv);
    item.appendChild(infoDiv);
    item.appendChild(scoreDiv);
    rankingListEl.appendChild(item);
  });
}

// ==========================================
// ★ 管理者用パネル（admin-panel）の処理
// ==========================================
// ==========================================
// ★ 管理者用パネル（admin-panel）の処理（非表示＆特別タグ付与対応）
// ==========================================
const adminPanel = document.getElementById('admin-panel');
const adminStatusEl = document.getElementById('admin-status');
const adminRankingListEl = document.getElementById('admin-ranking-list');
const closeAdminBtn = document.getElementById('close-admin-btn');

// 付与可能な特別タグ一覧
const SPECIAL_TAG_OPTIONS = [
  { value: '', label: '特別タグなし' },
  { value: '開発者', label: '👑 [開発者]' },
  { value: 'コンテンツクリエイター', label: '👑 [コンテンツクリエイター]' },
  { value: '公認マスター', label: '👑 [公認マスター]' }
];

if (closeAdminBtn) {
  closeAdminBtn.addEventListener('click', () => {
    adminPanel.classList.add('hidden');
  });
}

if (adminPanel) {
  adminPanel.addEventListener('click', (e) => {
    if (e.target === adminPanel) adminPanel.classList.add('hidden');
  });
}

// ★ 管理者用パスワード（お好きな文字列に変更してください）
const ADMIN_SECRET_PASSWORD = 'admin1234';

// 管理者パネルを開いて上位20人（非表示含む）を表示（二重ロック付き）
async function openAdminPanel() {
  if (!supabaseClient) {
    alert('Supabaseが未接続です');
    return;
  }

  // 1. 特定の人（Supabase上で is_admin = true のプレイヤーID）かチェック
  const authRes = await supabaseClient
    .from('rankings')
    .select('is_admin')
    .eq('player_id', playerId)
    .maybeSingle();

  if (authRes.error || !authRes.data || authRes.data.is_admin !== true) {
    alert('アクセス権限がありません。');
    return;
  }

  // 2. パスワード認証チェック
  const inputPass = window.prompt('管理者パスワードを入力してください：');
  if (inputPass === null) return; // キャンセル時
  if (inputPass !== ADMIN_SECRET_PASSWORD) {
    alert('パスワードが違います。');
    return;
  }

  adminPanel.classList.remove('hidden');
  await fetchAndRenderAdminRankings();
}


async function fetchAndRenderAdminRankings() {
  adminRankingListEl.innerHTML = '';
  if (!supabaseClient) {
    adminStatusEl.textContent = 'Supabaseが未接続です';
    return;
  }

  adminStatusEl.textContent = '全データ取得中...';

  const res = await supabaseClient
    .from('rankings')
    .select('*')
    .order('high_score', { ascending: false })
    .limit(20);

  if (res.error) {
    adminStatusEl.textContent = 'エラー: ' + res.error.message;
    return;
  }

  const data = res.data || [];
  adminStatusEl.textContent = '上位20名のスコア管理・特別タグ付与';

  data.forEach((row, index) => {
    const item = document.createElement('div');
    item.className = 'ranking-row' + (row.is_hidden ? ' is-hidden-user' : '');

    const posDiv = document.createElement('div');
    posDiv.className = 'rank-pos';
    posDiv.textContent = (index + 1) + '位';

    const infoDiv = document.createElement('div');
    infoDiv.className = 'rank-player-info';

    const nameDiv = document.createElement('div');
    nameDiv.className = 'rank-player-name';
    const currentSpecials = Array.isArray(row.special_tags) ? row.special_tags : [];
    const badgeText = currentSpecials.length > 0 ? ' 👑[' + currentSpecials.join(', ') + ']' : '';
    nameDiv.textContent = row.player_name + badgeText + (row.is_hidden ? ' 【非表示中】' : '');

    const titleDiv = document.createElement('div');
    titleDiv.className = 'rank-player-title ' + (row.title_class || 'rank-gray');
    titleDiv.textContent = (row.title_name || '') + ' (' + Number(row.high_score).toLocaleString() + ' pt)';

    infoDiv.appendChild(nameDiv);
    infoDiv.appendChild(titleDiv);

    // 右側コントロールボックス（非表示ボタン ＋ 特別タグ付与セレクト）
    const ctrlBox = document.createElement('div');
    ctrlBox.className = 'admin-controls-box';

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    if (row.is_hidden) {
      toggleBtn.className = 'admin-action-btn admin-show-btn';
      toggleBtn.textContent = '復活させる';
      toggleBtn.addEventListener('click', () => toggleUserHidden(row.player_id, false));
    } else {
      toggleBtn.className = 'admin-action-btn admin-hide-btn';
      toggleBtn.textContent = '非表示にする';
      toggleBtn.addEventListener('click', () => toggleUserHidden(row.player_id, true));
    }

    // 特別タグ付与プルダウン
    const tagSelect = document.createElement('select');
    tagSelect.className = 'admin-tag-select';
    SPECIAL_TAG_OPTIONS.forEach(optDef => {
      const opt = document.createElement('option');
      opt.value = optDef.value;
      opt.textContent = optDef.label;
      if (optDef.value && currentSpecials.includes(optDef.value)) {
        opt.selected = true;
      }
      tagSelect.appendChild(opt);
    });

    tagSelect.addEventListener('change', (e) => {
      updateUserSpecialTag(row.player_id, e.target.value);
    });

    ctrlBox.appendChild(toggleBtn);
    ctrlBox.appendChild(tagSelect);

    item.appendChild(posDiv);
    item.appendChild(infoDiv);
    item.appendChild(ctrlBox);
    adminRankingListEl.appendChild(item);
  });
}

// 対象プレイヤーの非表示フラグをSupabase上で更新する
async function toggleUserHidden(targetPlayerId, hideFlag) {
  if (!supabaseClient) return;
  adminStatusEl.textContent = '更新中...';

  const res = await supabaseClient
    .from('rankings')
    .update({ is_hidden: hideFlag })
    .eq('player_id', targetPlayerId);

  if (res.error) {
    alert('更新エラー: ' + res.error.message);
    return;
  }

  await fetchAndRenderAdminRankings();
}

// 対象プレイヤーの特別タグ（special_tags）をSupabase上で更新する
async function updateUserSpecialTag(targetPlayerId, selectedTag) {
  if (!supabaseClient) return;
  adminStatusEl.textContent = '特別タグを更新中...';

  const newSpecialTags = selectedTag ? [selectedTag] : [];

  const res = await supabaseClient
    .from('rankings')
    .update({ special_tags: newSpecialTags })
    .eq('player_id', targetPlayerId);

  if (res.error) {
    alert('タグ付与エラー: ' + res.error.message);
    return;
  }

  // 自分自身に付与した場合はローカルにも即反映
  if (targetPlayerId === playerId) {
    localStorage.setItem('typingSpecialTags', JSON.stringify(newSpecialTags));
  }

  await fetchAndRenderAdminRankings();
}



// ==========================================
// ★ プロフィール画面の開閉・保存処理（特別タグ対応）
// ==========================================
const SPECIAL_TAG_LABELS = {
  '開発者': '👑 [開発者] (限定付与)',
  'コンテンツクリエイター': '👑 [コンテンツクリエイター] (限定付与)',
  '公認マスター': '👑 [公認マスター] (限定付与)'
};

profileBtn.addEventListener('click', async () => {
  playerNameInput.value = playerName;

  // Supabaseから最新の特別タグ(special_tags)を取得して反映
  let mySpecialTags = JSON.parse(localStorage.getItem('typingSpecialTags')) || [];
  if (supabaseClient) {
    const res = await supabaseClient
      .from('rankings')
      .select('special_tags')
      .eq('player_id', playerId)
      .maybeSingle();

    if (res.data && Array.isArray(res.data.special_tags)) {
      mySpecialTags = res.data.special_tags;
      localStorage.setItem('typingSpecialTags', JSON.stringify(mySpecialTags));
    }
  }

  // 一旦既存の「👑」特別タグ選択肢をリセットしてから追加し直す
  if (playerTagSelect) {
    Array.from(playerTagSelect.options).forEach(opt => {
      if (opt.dataset.isSpecial === 'true') opt.remove();
    });

    mySpecialTags.forEach(tagVal => {
      if (tagVal) {
        const opt = document.createElement('option');
        opt.value = tagVal;
        opt.textContent = SPECIAL_TAG_LABELS[tagVal] || ('👑 [' + tagVal + '] (限定付与)');
        opt.dataset.isSpecial = 'true';
        playerTagSelect.appendChild(opt);
      }
    });

    playerTagSelect.value = playerTag;
  }

  equippedTitleSelect.innerHTML = '';
  const availableTitles = allTitles.filter(t => unlockedTitles.includes(t.id));
  availableTitles.forEach(t => {
    const opt = document.createElement('option');
    opt.value = t.id;
    opt.textContent = t.name;
    if (t.id === equippedTitleId) opt.selected = true;
    equippedTitleSelect.appendChild(opt);
  });

  profileModal.classList.remove('hidden');
});

saveProfileBtn.addEventListener('click', async () => {
  const inputVal = playerNameInput.value.trim();
  playerName = inputVal.length > 0 ? inputVal : 'ゲスト';
  playerTag = playerTagSelect ? playerTagSelect.value : '';
  equippedTitleId = equippedTitleSelect.value || 't1';

  localStorage.setItem('typingPlayerName', playerName);
  localStorage.setItem('typingPlayerTag', playerTag);
  localStorage.setItem('typingEquippedTitleId', equippedTitleId);

  updateProfileUI();
  profileModal.classList.add('hidden');

  if (highScore > 0) {
    await syncScoreToSupabase();
  }
});

// ==========================================
// ★ ランキング画面の開閉処理
// ==========================================
rankingBtn.addEventListener('click', async () => {
  rankingModal.classList.remove('hidden');
  rankingStatusEl.textContent = 'データを同期中...';
  if (highScore > 0) {
    await syncScoreToSupabase();
  }
  await fetchAndRenderRankings();
});

closeRankingBtn.addEventListener('click', () => {
  rankingModal.classList.add('hidden');
});

rankingModal.addEventListener('click', (e) => {
  if (e.target === rankingModal) rankingModal.classList.add('hidden');
});

// ==========================================
// ★ 称号一覧ポップアップの生成と開閉
// ==========================================
titleListBtn.addEventListener('click', () => {
  renderTitlesGrid();
  titlesModal.classList.remove('hidden');
});

closeTitlesBtn.addEventListener('click', () => {
  titlesModal.classList.add('hidden');
});

titlesModal.addEventListener('click', (e) => {
  if (e.target === titlesModal) titlesModal.classList.add('hidden');
});

function renderTitlesGrid() {
  titlesGrid.innerHTML = '';
  const unlockedSecrets = secretTitlesList.filter(item => unlockedTitles.includes(item.id));

  unlockedCountEl.textContent = unlockedTitles.length;
  totalTitlesCountEl.textContent = titlesList.length + unlockedSecrets.length;

  unlockedSecrets.forEach(item => {
    const card = document.createElement('div');
    card.className = 'title-card unlocked secret-card';

    const tag = document.createElement('div');
    tag.className = 'secret-tag';
    tag.textContent = '★ SECRET TITLE ★';

    const nameDiv = document.createElement('div');
    nameDiv.className = 'title-card-name ' + item.rankClass;
    nameDiv.textContent = item.name;

    const reqDiv = document.createElement('div');
    reqDiv.className = 'title-card-req';
    reqDiv.textContent = item.reqText;

    card.appendChild(tag);
    card.appendChild(nameDiv);
    card.appendChild(reqDiv);
    titlesGrid.appendChild(card);
  });

  titlesList.forEach(item => {
    const isUnlocked = unlockedTitles.includes(item.id);
    const card = document.createElement('div');
    card.className = 'title-card ' + (isUnlocked ? 'unlocked' : 'locked');

    const nameDiv = document.createElement('div');
    nameDiv.className = 'title-card-name ' + (isUnlocked ? item.rankClass : 'rank-gray');
    nameDiv.textContent = isUnlocked ? item.name : '？？？';

    const reqDiv = document.createElement('div');
    reqDiv.className = 'title-card-req';
    reqDiv.textContent = '条件: ' + item.reqText;

    card.appendChild(nameDiv);
    card.appendChild(reqDiv);
    titlesGrid.appendChild(card);
  });
}

function getTitleForScore(finalScore) {
  return titlesList.find(t => finalScore >= t.min && finalScore <= t.max) || titlesList.at(0);
}

// ==========================================
// ★ スキン設定ポップアップの開閉処理
// ==========================================
skinBtn.addEventListener('click', () => {
  skinModal.classList.remove('hidden');
});

closeSkinBtn.addEventListener('click', () => {
  skinModal.classList.add('hidden');
});

skinModal.addEventListener('click', (e) => {
  if (e.target === skinModal) skinModal.classList.add('hidden');
});

themeSelect.addEventListener('change', (e) => {
  currentTheme = e.target.value;
  localStorage.setItem('typingTheme', currentTheme);
  applyDesignSettings();
});

fontSelect.addEventListener('change', (e) => {
  currentFont = e.target.value;
  localStorage.setItem('typingFont', currentFont);
  applyDesignSettings();
});

function applyDesignSettings() {
  document.body.className = currentTheme + ' ' + currentFont;
}

// ==========================================
// ★ 設定ポップアップ（難易度選択）の開閉処理
// ==========================================
const settingsModal = document.getElementById('settings-modal');
const settingsBtn = document.getElementById('settings-btn');
const closeSettingsBtn = document.getElementById('close-settings-btn');
const soloDifficultySelect = document.getElementById('solo-difficulty-select');
const reqExpNumEl = document.getElementById('req-exp-num');

let soloDifficulty = localStorage.getItem('typingSoloDifficulty') || 'classic';
if (soloDifficultySelect) {
  soloDifficultySelect.value = soloDifficulty;
  soloDifficultySelect.addEventListener('change', (e) => {
    soloDifficulty = e.target.value;
    localStorage.setItem('typingSoloDifficulty', soloDifficulty);
  });
}

if (settingsBtn && settingsModal) {
  settingsBtn.addEventListener('click', () => {
    settingsModal.classList.remove('hidden');
  });
}

if (closeSettingsBtn && settingsModal) {
  closeSettingsBtn.addEventListener('click', () => {
    settingsModal.classList.add('hidden');
  });
}

if (settingsModal) {
  settingsModal.addEventListener('click', (e) => {
    if (e.target === settingsModal) settingsModal.classList.add('hidden');
  });
}


// ==========================================
// ★ ゲーム進行・タイピング処理（経験値 +1ずつ増加＆必要EXP 100固定）
// ==========================================
let timeLeft = 60;
let score = 0;
let correctKeyCount = 0;
let missCount = 0;
let isWaitingForFirstKey = false;
let isPlaying = false;
let timerId = null;
let missTimerId = null;

let level = 1;
let currentExp = 0;
let requiredExp = 100;
let comboCount = 0;
let expMultiplier = 1;

let currentWord = {};
let kanaChunks = new Array();
let chunkIndex = 0;
let currentInput = '';
let typedRomaji = '';
let allowExtraN = false;

startBtn.addEventListener('click', prepareGame);
retryBtn.addEventListener('click', prepareGame);
titleBtn.addEventListener('click', returnToTitle);

function returnToTitle() {
  clearInterval(timerId);
  clearTimeout(missTimerId);
  isPlaying = false;
  isWaitingForFirstKey = false;

  gameScreen.classList.add('hidden');
  resultScreen.classList.add('hidden');
  startScreen.classList.remove('hidden');
  highScoreBadge.classList.remove('hidden');
  updateProfileUI();
}

function resetLevelSystem() {
  level = 1;
  currentExp = 0;
  // エクストリーム（extreme または expert）なら必要EXP 200、クラシックなら 100
  const isExtreme = (soloDifficulty === 'extreme' || soloDifficulty === 'expert');
  requiredExp = isExtreme ? 200 : 100;
  if (reqExpNumEl) {
    reqExpNumEl.textContent = requiredExp;
  }
  comboCount = 0;
  expMultiplier = 1;
  updateLevelUI();
}


function updateLevelUI() {
  levelNumEl.textContent = level;
  multNumEl.textContent = level;
  document.getElementById('exp-num').textContent = currentExp;

  const percentage = Math.min(100, (currentExp / requiredExp) * 100);
  expBarFillEl.style.height = percentage + '%';

  // 毎クリック経験値（expMultiplier）に応じた4段階の色分け
  let tier = 1;
  if (expMultiplier >= 201) {
    tier = 4; // 201以上：虹色
  } else if (expMultiplier >= 100) {
    tier = 3; // 100〜200：青・紫
  } else if (expMultiplier >= 51) {
    tier = 2; // 51〜99：オレンジ〜赤
  } else {
    tier = 1; // 1〜50：黄色・オレンジ
  }

  expBarFillEl.className = 'exp-bar-fill exp-tier-' + tier;

  if (expMultiplier >= 2) {
    comboBadge.textContent = '🔥 ノーミス継続！EXP +' + expMultiplier.toLocaleString();
    comboBadge.className = 'combo-badge badge-tier-' + tier;
    comboBadge.classList.remove('hidden');
  } else {
    comboBadge.classList.add('hidden');
  }
}

function handleCorrectKey() {
  correctKeyCount++;
  comboCount++;

  expMultiplier = comboCount;

  score += level;
  scoreEl.textContent = score.toLocaleString();

  currentExp += expMultiplier;

  let leveledUp = false;
  while (currentExp >= requiredExp) {
    currentExp -= requiredExp;
    level++;
    leveledUp = true;
  }

  if (leveledUp) {
    playLevelUpSound();
  } else {
    playCorrectSound();
  }

  updateLevelUI();
}

let clearedWordCount = 0; // クリアした単語数のカウンター

function prepareGame() {
  startScreen.classList.add('hidden');
  resultScreen.classList.add('hidden');
  highScoreBadge.classList.add('hidden');
  skinModal.classList.add('hidden');
  titlesModal.classList.add('hidden');
  profileModal.classList.add('hidden');
  rankingModal.classList.add('hidden');
  gameScreen.classList.remove('hidden');

  timeLeft = 60;
  score = 0;
  correctKeyCount = 0;
  missCount = 0;
  clearedWordCount = 0; // クリア単語数をリセット
  currentWord = {};
  timerEl.textContent = timeLeft;
  scoreEl.textContent = score;

  resetLevelSystem();

  isWaitingForFirstKey = true;
  isPlaying = false;
  guideText.classList.remove('hidden');
  guideText.textContent = '何かキーを押すとスタートします！';

  allowExtraN = false;
  clearMissEffect();
  setNextWord();
}
function parseKana(kana) {
const chunks = new Array();
let i = 0;
while (i < kana.length) {
if (kana.charAt(i) === 'っ') {
if (i + 1 < kana.length) {
const nextTwo = kana.slice(i + 1, i + 3);
const nextOne = kana.charAt(i + 1);
let nextPatterns = new Array();
if (kanaMap[nextTwo]) {
nextPatterns = kanaMap[nextTwo];
} else if (kanaMap[nextOne]) {
nextPatterns = kanaMap[nextOne];
}
if (nextPatterns.length > 0) {
const sokuonPatterns = [...new Set(nextPatterns.map(p => p.charAt(0)))].filter(c => !'aiueon'.includes(c));
sokuonPatterns.push('xtu', 'ltu');
chunks.push(sokuonPatterns);
i++;
continue;
}
}
chunks.push(['xtu', 'ltu']);
i++;
continue;
}
const twoChars = kana.slice(i, i + 2);
if (kanaMap[twoChars]) {
chunks.push(kanaMap[twoChars]);
i += 2;
continue;
}
const oneChar = kana.charAt(i);
if (oneChar === 'ん') {
if (i === kana.length - 1) {
chunks.push(['nn']);
i++;
continue;
}
const nextTwo = kana.slice(i + 1, i + 3);
const nextOne = kana.charAt(i + 1);
const nextPatterns = kanaMap[nextTwo] || kanaMap[nextOne] || new Array();
const needDoubleN = nextPatterns.some(p => 'aiueony'.includes(p.charAt(0)));
chunks.push(needDoubleN ? ['nn'] : ['nn', 'n']);
i++;
continue;
}
if (kanaMap[oneChar]) {
chunks.push(kanaMap[oneChar]);
} else {
chunks.push([oneChar]);
}
i++;
}
return chunks;
}
function setNextWord() {
  let targetList;
  const isExtreme = (soloDifficulty === 'extreme' || soloDifficulty === 'expert');

  if (isExtreme) {
    // エクストリーム時は最初から一番難しい超上級（expert）のみ出題
    targetList = wordListsByLevel.expert;
  } else {
    // クラシック時はクリアした単語数に応じて自動レベルアップ
    if (clearedWordCount < 5) {
      targetList = wordListsByLevel.easy;
    } else if (clearedWordCount < 10) {
      targetList = wordListsByLevel.normal;
    } else if (clearedWordCount < 15) {
      targetList = wordListsByLevel.hard;
    } else {
      targetList = wordListsByLevel.expert;
    }
  }

  // 直前と同じ単語が連続しないように除外する
  const candidates = targetList.filter(w => w.jp !== currentWord.jp);
  const pool = candidates.length > 0 ? candidates : targetList;

  const randomIndex = Math.floor(Math.random() * pool.length);
  currentWord = pool.at(randomIndex);
  kanaChunks = parseKana(currentWord.kana.trim());
  chunkIndex = 0;
  currentInput = '';
  typedRomaji = '';
  allowExtraN = false;
  clearMissEffect();
  updateWordDisplay();
}


// 現在の問題をスキップする処理（Tabキー・スキップボタン共通）
function skipCurrentWord() {
  if (!isPlaying) return;
  comboCount = 0;
  expMultiplier = 1;
  updateLevelUI();
  clearMissEffect();
  setNextWord();
}

const skipBtn = document.getElementById('skip-btn');
if (skipBtn) {
  skipBtn.addEventListener('click', () => {
    skipCurrentWord();
    skipBtn.blur(); // ボタンを押した後にSpaceキーで誤作動しないようフォーカスを外す
  });
}



function updateWordDisplay() {
jpWordEl.textContent = currentWord.jp;
typedEl.textContent = typedRomaji;
    if (chunkIndex >= kanaChunks.length) {
      clearedWordCount++; // クリア単語数を1増やす
      setNextWord();
    }
const currentPatterns = kanaChunks.at(chunkIndex);
const matchedPattern = currentPatterns.find(p => p.startsWith(currentInput)) || currentPatterns.at(0);
let remaining = matchedPattern.slice(currentInput.length);
for (let i = chunkIndex + 1; i < kanaChunks.length; i++) {
remaining += kanaChunks.at(i).at(0);
}
missCharEl.textContent = remaining.charAt(0);
untypedEl.textContent = remaining.slice(1);
}
function triggerMissEffect() {
clearTimeout(missTimerId);
missCharEl.classList.remove('miss-error');
void missCharEl.offsetWidth;
missCharEl.classList.add('miss-error');
missTimerId = setTimeout(() => {
clearMissEffect();
}, 1000);
}
function clearMissEffect() {
clearTimeout(missTimerId);
missCharEl.classList.remove('miss-error');
}
// 押されているキーを記録するセット（Esc + Ctrl + A の同時押し検知用）
const pressedKeys = new Set();

document.addEventListener('keyup', (e) => {
  pressedKeys.delete(e.key.toLowerCase());
});

window.addEventListener('blur', () => {
  pressedKeys.clear();
});



function isAnyModalOpen() {
  return !skinModal.classList.contains('hidden') ||
         !titlesModal.classList.contains('hidden') ||
         !profileModal.classList.contains('hidden') ||
         !rankingModal.classList.contains('hidden') ||
         (settingsModal && !settingsModal.classList.contains('hidden')) ||
         (adminPanel && !adminPanel.classList.contains('hidden'));
}

document.addEventListener('keydown', (e) => {
  const lowerKey = e.key.toLowerCase();
  pressedKeys.add(lowerKey);

  // ★ タイトル画面で「Esc + Ctrl + A」または「Ctrl + Alt + A」を押したら管理者パネルを開く
  const isStartVisible = !startScreen.classList.contains('hidden');
  const isAdminShortcut =
    (e.ctrlKey && lowerKey === 'a' && pressedKeys.has('escape')) ||
    (e.ctrlKey && e.altKey && lowerKey === 'a');

  if (isStartVisible && isAdminShortcut) {
    e.preventDefault();
    pressedKeys.clear();
    openAdminPanel();
    return;
  }

  // ポップアップが開いているとき
  if (isAnyModalOpen()) {
    if (e.key === 'Escape') {
      skinModal.classList.add('hidden');
      titlesModal.classList.add('hidden');
      profileModal.classList.add('hidden');
      rankingModal.classList.add('hidden');
      if (adminPanel) adminPanel.classList.add('hidden');
    }
    return;
  }


  // 1. タイトル画面または結果画面で「Spaceキー」を押したら即座にゲーム開始
  if (e.code === 'Space' || e.key === ' ') {
    const isStartVisible = !startScreen.classList.contains('hidden');
    const isResultVisible = !resultScreen.classList.contains('hidden');
    if (isStartVisible || isResultVisible) {
      e.preventDefault(); // 画面スクロールやボタン二重押しを防ぐ
      prepareGame();
      return;
    }
  }

  // 2. タイピング画面（待機中・プレイ中）で「Escキー」を押したらホーム画面へ戻る
  if (e.key === 'Escape') {
    if (!gameScreen.classList.contains('hidden')) {
      e.preventDefault();
      returnToTitle();
      return;
    }
  }

  // 3. プレイ中に「Tabキー」を押したら問題をスキップ
  if (e.key === 'Tab') {
    if (!gameScreen.classList.contains('hidden')) {
      e.preventDefault(); // ブラウザのフォーカス移動を防ぐ
      if (isPlaying) {
        skipCurrentWord();
      }
      return;
    }
  }

  // 文字キー以外の特殊キー（Shiftなど）は無視
  if (e.key.length !== 1) return;

  // 最初のキー入力でタイマーをスタート（Spaceキーでもスタート可能）
  if (isWaitingForFirstKey) {
    isWaitingForFirstKey = false;
    isPlaying = true;
    guideText.classList.add('hidden');
    playCorrectSound();
    startTimer();
    return;
  }

  if (!isPlaying) return;

  const key = e.key.toLowerCase();

  // 単語の途中の「ん」を n 1回で抜けた直後に、2回目の n が押された場合
  if (allowExtraN && key === 'n' && currentInput === '') {
    allowExtraN = false;
    clearMissEffect();
    typedRomaji += 'n';
    handleCorrectKey();
    updateWordDisplay();
    return;
  }

  const nextInput = currentInput + key;
  const currentPatterns = kanaChunks.at(chunkIndex);

  const exactMatch = currentPatterns.find(p => p === nextInput);
  const prefixMatch = currentPatterns.find(p => p.startsWith(nextInput));

  if (prefixMatch) {
    allowExtraN = false;
    clearMissEffect();
    currentInput = nextInput;
    typedRomaji += key;
    handleCorrectKey();

    if (exactMatch) {
      if (exactMatch === 'n' && currentPatterns.includes('nn')) {
        allowExtraN = true;
      }
      chunkIndex++;
      currentInput = '';
    }

    updateWordDisplay();

    if (chunkIndex >= kanaChunks.length) {
      clearedWordCount++;
      setNextWord();
    }
  } else {
    comboCount = 0;
    expMultiplier = 1;
    updateLevelUI();
    playWrongSound();
    triggerMissEffect();
    missCount++;
  }
});
function startTimer() {
timerId = setInterval(() => {
timeLeft--;
timerEl.textContent = timeLeft;
if (timeLeft <= 0) {
endGame();
}
}, 1000);
}
async function endGame() {
  clearInterval(timerId);
  clearMissEffect();
  isPlaying = false;
  gameScreen.classList.add('hidden');
  resultScreen.classList.remove('hidden');

  finalScoreEl.textContent = score.toLocaleString();
  finalLevelEl.textContent = level;
  missCountEl.textContent = missCount;

  let isUnlockedUpdated = false;

  // 1. 隠し称号の達成チェック
  const playStats = {
    score: score,
    level: level,
    miss: missCount,
    correctKeys: correctKeyCount
  };
  const earnedSecrets = secretTitlesList.filter(s => s.check(playStats));

  if (earnedSecrets.length > 0 && secretResultBox && secretResultList) {
    secretResultList.innerHTML = '';
    earnedSecrets.forEach(sec => {
      const div = document.createElement('div');
      div.className = 'secret-result-item ' + sec.rankClass;
      div.textContent = sec.name;
      secretResultList.appendChild(div);

      if (!unlockedTitles.includes(sec.id)) {
        unlockedTitles.push(sec.id);
        isUnlockedUpdated = true;
      }
    });
    secretResultBox.classList.remove('hidden');
  } else if (secretResultBox) {
    secretResultBox.classList.add('hidden');
  }

  // 2. 通常称号の判定と表示（毎回必ず表示）
  const earnedTitle = getTitleForScore(score);
  if (resultTitleNameEl && earnedTitle) {
    resultTitleNameEl.textContent = earnedTitle.name;
    resultTitleNameEl.className = 'result-title-name ' + earnedTitle.rankClass;

    if (!unlockedTitles.includes(earnedTitle.id)) {
      unlockedTitles.push(earnedTitle.id);
      isUnlockedUpdated = true;
      if (newTitleBadgeEl) newTitleBadgeEl.classList.remove('hidden');
    } else {
      if (newTitleBadgeEl) newTitleBadgeEl.classList.add('hidden');
    }
  }

  if (isUnlockedUpdated) {
    localStorage.setItem('typingUnlockedTitles', JSON.stringify(unlockedTitles));
  }

  // 3. ハイスコア更新チェック＆Supabase送信
  if (score > highScore) {
    highScore = score;
    localStorage.setItem('typingHighScore', highScore);
    highScoreEl.textContent = highScore.toLocaleString();
    newRecordMsg.classList.remove('hidden');
    await syncScoreToSupabase();
  } else {
    newRecordMsg.classList.add('hidden');
  }
}