import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputStockPricesSchema } from '../components'

export const stockPricesHandler = new Hono().post(
  '/StockPrices',
  tbValidator('json', InputStockPricesSchema),
  (c) => { throw new Error('Not implemented') },
)
