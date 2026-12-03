import { Hono } from 'hono'
import { getAntichessHandler } from '../routes'

export const antichessHandler = new Hono().get(
  '/antichess',
  getAntichessHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
