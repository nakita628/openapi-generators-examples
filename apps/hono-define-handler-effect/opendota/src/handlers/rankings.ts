import { Hono } from 'hono'
import { getRankingsHandler } from '../routes'

export const rankingsHandler = new Hono().get(
  '/rankings',
  getRankingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
