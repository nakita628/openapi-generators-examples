import { Hono } from 'hono'
import {
  getGifsHandler,
  getGifsRandomHandler,
  getGifsSearchHandler,
  getGifsTranslateHandler,
  getGifsTrendingHandler,
  getGifsGifIdHandler,
} from '../routes'

export const gifsHandler = new Hono()
  .get(
    '/gifs',
    getGifsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gifs/random',
    getGifsRandomHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gifs/search',
    getGifsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gifs/translate',
    getGifsTranslateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gifs/trending',
    getGifsTrendingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gifs/:gifId',
    getGifsGifIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
