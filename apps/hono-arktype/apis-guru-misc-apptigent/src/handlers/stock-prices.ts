import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputStockPricesSchema } from '../components'

export const stockPricesHandler = new Hono().post(
  '/StockPrices',
  sValidator('json', InputStockPricesSchema),
  (c) => { throw new Error('Not implemented') },
)
