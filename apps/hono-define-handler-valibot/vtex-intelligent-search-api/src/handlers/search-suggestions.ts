import { Hono } from 'hono'
import { getSearchSuggestionsHandler } from '../routes'

export const searchSuggestionsHandler = new Hono().get(
  '/search_suggestions',
  getSearchSuggestionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
