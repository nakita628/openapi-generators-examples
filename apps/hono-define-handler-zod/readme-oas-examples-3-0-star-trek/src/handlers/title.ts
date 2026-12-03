import { Hono } from 'hono'
import { getTitleHandler, getTitleSearchHandler, postTitleSearchHandler } from '../routes'

export const titleHandler = new Hono()
  .get(
    '/title',
    getTitleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/title/search',
    getTitleSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/title/search',
    postTitleSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
