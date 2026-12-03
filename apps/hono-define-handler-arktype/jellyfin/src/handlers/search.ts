import { Hono } from 'hono'
import { getSearchHintsHandler } from '../routes'

export const searchHandler = new Hono().get(
  '/Search/Hints',
  getSearchHintsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
