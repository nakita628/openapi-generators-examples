import { Hono } from 'hono'
import {
  getStickersRandomHandler,
  getStickersSearchHandler,
  getStickersTranslateHandler,
  getStickersTrendingHandler,
} from '../routes'

export const stickersHandler = new Hono()
  .get(
    '/stickers/random',
    getStickersRandomHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stickers/search',
    getStickersSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stickers/translate',
    getStickersTranslateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stickers/trending',
    getStickersTrendingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
