import { Hono } from 'hono'
import { getTopSearchesHandler } from '../routes'

export const topSearchesHandler = new Hono().get(
  '/top_searches',
  getTopSearchesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
