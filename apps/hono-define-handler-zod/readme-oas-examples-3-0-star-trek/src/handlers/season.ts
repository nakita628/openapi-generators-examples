import { Hono } from 'hono'
import { getSeasonHandler, getSeasonSearchHandler, postSeasonSearchHandler } from '../routes'

export const seasonHandler = new Hono()
  .get(
    '/season',
    getSeasonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/season/search',
    getSeasonSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/season/search',
    postSeasonSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
