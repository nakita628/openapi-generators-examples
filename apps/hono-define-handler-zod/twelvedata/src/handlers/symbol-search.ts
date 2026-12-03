import { Hono } from 'hono'
import { getSymbolSearchHandler } from '../routes'

export const symbolSearchHandler = new Hono().get(
  '/symbol_search',
  getSymbolSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
