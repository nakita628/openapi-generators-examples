import { Hono } from 'hono'
import { getSearchJsonHandler } from '../routes'

export const searchJsonHandler = new Hono().get(
  '/search.json',
  getSearchJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
