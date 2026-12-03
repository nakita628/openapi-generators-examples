import { Hono } from 'hono'
import { getTopicsSearchHandler } from '../routes'

export const topicsHandler = new Hono().get(
  '/topics/search',
  getTopicsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
