import { Hono } from 'hono'
import { getBookHandler, getBookSearchHandler, postBookSearchHandler } from '../routes'

export const bookHandler = new Hono()
  .get(
    '/book',
    getBookHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/book/search',
    getBookSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/book/search',
    postBookSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
