import { Hono } from 'hono'
import { getForexPairsHandler } from '../routes'

export const forexPairsHandler = new Hono().get(
  '/forex_pairs',
  getForexPairsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
