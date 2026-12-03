import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputMarketIndexSchema } from '../components'

export const marketIndexHandler = new Hono().post(
  '/MarketIndex',
  tbValidator('json', InputMarketIndexSchema),
  (c) => { throw new Error('Not implemented') },
)
