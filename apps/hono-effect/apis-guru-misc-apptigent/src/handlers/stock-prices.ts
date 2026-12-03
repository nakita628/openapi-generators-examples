import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputStockPricesSchema } from '../components'

export const stockPricesHandler = new Hono().post(
  '/StockPrices',
  sValidator('json', Schema.toStandardSchemaV1(InputStockPricesSchema)),
  (c) => { throw new Error('Not implemented') },
)
