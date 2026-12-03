import { Hono } from 'hono'
import { getMarketsThisHandler } from '../routes'

export const marketsHandler = new Hono().get(
  '/markets/this',
  getMarketsThisHandler(async (c) => { throw new Error('Not implemented') }),
)
