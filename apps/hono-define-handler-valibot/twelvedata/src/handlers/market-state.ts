import { Hono } from 'hono'
import { getMarketStateHandler } from '../routes'

export const marketStateHandler = new Hono().get(
  '/market_state',
  getMarketStateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
