import { Hono } from 'hono'
import { getRsiHandler } from '../routes'

export const rsiHandler = new Hono().get(
  '/rsi',
  getRsiHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
