import { Hono } from 'hono'
import { getSearchSuggestHandler } from '../routes'

export const searchSuggestHandler = new Hono().get(
  '/search-suggest',
  getSearchSuggestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
