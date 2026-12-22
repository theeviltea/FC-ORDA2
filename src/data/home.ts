import type { Person, Product } from '@/components';

import { img } from './images';

/** Mock content for the home screen (mirrors Main on the design canvas). */
export const stories = [
  { label: 'VS Елімай', cover: img.storyElimai, fresh: true, live: true },
  { label: 'VS Тобыл', cover: img.storyTobyl, fresh: true, live: false },
  { label: 'VS Жеңіс', cover: img.storyZhenis, fresh: false, live: false },
  { label: 'VS Қызылжар', cover: img.storyKyzylzhar, fresh: false, live: false },
];

export const nextTicket = { match: 'ORDA — Тобыл', meta: '12 АВГ · СЕКТОР A · РЯД 8' };

export const nextMatch = {
  league: 'Премьер-Лига 2026, 20 тур',
  when: '24 авг 2026, 19:00 · Шымкент',
  home: { name: 'ОРДАБАСЫ', logo: img.crest },
  away: { name: 'ТОБЫЛ', logo: img.clubTobyl },
  /** Seconds left at the moment the screen opens (design value 2 д 05:18:36). */
  startsIn: 191916,
};

export const products: (Product & { id: string })[] = [
  { id: 'jersey', name: 'Футболка ORDA', price: '24 990 ₸', badge: 'Новое', tone: 'new', photo: img.jersey },
  { id: 'mug', name: 'Кружка «Ордабасы»', price: '6 990 ₸', badge: 'Хит продаж', tone: 'hit', photo: img.mug },
  { id: 'hoodie', name: 'Спортивное худи (синее)', price: '18 990 ₸', photo: img.hoodie },
];

export const videos = [
  { title: 'Ордабасы — Кайрат', meta: 'Чемпионат · Полный матч', cover: img.videoGoal, live: true },
  { title: 'Тренировка команды', meta: 'Тренировки', cover: img.videoTraining, live: false },
];

export const playerOfMatch = {
  num: '10',
  name: 'Эльхан Астанов',
  role: 'Полузащитник',
  rating: 0.68,
  stats: [
    { label: 'Сыграно минут', value: '8 712', w: 0.9 },
    { label: 'Матчи', value: '115', w: 0.7 },
    { label: 'Стартовый состав', value: '96', w: 0.6 },
    { label: 'Голы', value: '8', w: 0.34 },
    { label: 'Голевые передачи', value: '8', w: 0.34 },
  ],
};

export const squad: Person[] = [
  { num: '10', name: 'Эльхан Астанов', role: 'Полузащитник', who: 'astanov' },
  { num: '15', name: 'Жасулан Әмір', role: 'Защитник', who: 'amir' },
  { num: '1', name: 'Бекхан Шайзада', role: 'Вратарь', who: 'shaizada' },
  { num: '9', name: 'Эвертон Мораес', role: 'Нападающий', who: 'moraes' },
];

export const table = [
  { pos: 1, club: 'Ордабасы', logo: img.crest, p: 22, w: 16, d: 4, l: 2, gd: '+27', pts: 52, us: true },
  { pos: 2, club: 'Кайрат', logo: img.clubKairat, p: 22, w: 14, d: 5, l: 3, gd: '+19', pts: 47, us: false },
  { pos: 3, club: 'Астана', logo: img.clubAstana, p: 22, w: 12, d: 5, l: 5, gd: '+12', pts: 41, us: false },
];

export const news = [
  { id: 'lineup', title: 'Состав на матч с «Кайратом» объявлен', meta: 'Сегодня · Команда', img: img.newsLineup },
  { id: 'kit', title: 'Новая домашняя форма представлена', meta: 'Вчера · Клуб', img: img.newsTrio },
  { id: 'striker', title: 'Новый нападающий подписал контракт с клубом', meta: '31 июля · Клуб', img: img.newsShout },
];

/**
 * Партнёры клуба сезона 2026/27. Логотипы в едином стиле — тёмно-синий монохром.
 * Integra — генеральный партнёр (широкая карточка), остальные — сеткой в две колонки.
 */
/** Top tier first (shown as large cards), then the rest of the partners. */
export const sponsors = [
  { name: 'Integra Construction', role: 'Генеральный спонсор', logo: img.partnerIntegra, h: 46, ratio: 3.316 },
  { name: 'SCAT Airlines', role: 'Официальный авиаперевозчик', logo: img.partnerScat, h: 40, ratio: 4.935 },
  { name: 'Olimpbet', role: 'Титульный спонсор', logo: img.partnerOlimpbet, h: 36, ratio: 4.821 },
  { name: 'ERG', role: 'Партнёр', logo: img.partnerErg, h: 45, ratio: 1.292 },
  { name: 'Евразия — страхование жизни', role: 'Партнёр', logo: img.partnerEurasia, h: 27, ratio: 3.566 },
  { name: 'Евразия — страховая компания', role: 'Партнёр', logo: img.partnerEurasia2, h: 26, ratio: 3.762 },
  { name: 'ALLOFF', role: 'Партнёр', logo: img.partnerAlloff, h: 26, ratio: 4.737 },
  { name: 'Bank RBK', role: 'Партнёр', logo: img.partnerRbk, h: 37, ratio: 1.851 },
  { name: 'Qamalladin', role: 'Партнёр', logo: img.partnerQamalladin, h: 34, ratio: 2.188 },
  { name: 'Федерация мототуризма и спорта', role: 'Партнёр', logo: img.partnerFmt, h: 49, ratio: 1.062 },
  { name: 'World Class Shymkent', role: 'Партнёр', logo: img.partnerWorldclass, h: 32, ratio: 2.483 },
  { name: 'City Hotel', role: 'Партнёр', logo: img.partnerCityhotel, h: 32, ratio: 2.562 },
  { name: 'Esen', role: 'Партнёр', logo: img.partnerEsen, h: 26, ratio: 4.045 },
];
export const TOP_SPONSORS = 3;
