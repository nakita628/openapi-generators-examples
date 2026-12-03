import { Hono } from 'hono'
import { getMarketMoversMarketHandler } from '../routes'

export const marketMoversHandler = new Hono().get(
  '/market_movers/:market',
  getMarketMoversMarketHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
