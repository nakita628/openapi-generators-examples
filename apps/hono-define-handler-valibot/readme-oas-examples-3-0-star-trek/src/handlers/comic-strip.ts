import { Hono } from 'hono'
import {
  getComicStripHandler,
  getComicStripSearchHandler,
  postComicStripSearchHandler,
} from '../routes'

export const comicStripHandler = new Hono()
  .get(
    '/comicStrip',
    getComicStripHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/comicStrip/search',
    getComicStripSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/comicStrip/search',
    postComicStripSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
