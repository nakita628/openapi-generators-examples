import { Hono } from 'hono'
import { getComicsHandler, getComicsSearchHandler, postComicsSearchHandler } from '../routes'

export const comicsHandler = new Hono()
  .get(
    '/comics',
    getComicsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/comics/search',
    getComicsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/comics/search',
    postComicsSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
