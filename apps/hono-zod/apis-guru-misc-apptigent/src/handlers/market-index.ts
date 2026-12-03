import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputMarketIndexSchema } from '../components'

export const marketIndexHandler = new Hono().post(
  '/MarketIndex',
  sValidator('json', InputMarketIndexSchema),
  (c) => { throw new Error('Not implemented') },
)
