import { Hono } from 'hono'
import { getSearchHandler, getSearchAdvancedHandler } from '../routes'

export const searchHandler = new Hono()
  .get(
    '/search',
    getSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/advanced',
    getSearchAdvancedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
