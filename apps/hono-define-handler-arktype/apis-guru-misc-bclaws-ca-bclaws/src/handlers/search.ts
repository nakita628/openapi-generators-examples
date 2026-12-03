import { Hono } from 'hono'
import { getSearchAspectIdFullsearchHandler } from '../routes'

export const searchHandler = new Hono().get(
  '/search/:aspectId/fullsearch',
  getSearchAspectIdFullsearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
