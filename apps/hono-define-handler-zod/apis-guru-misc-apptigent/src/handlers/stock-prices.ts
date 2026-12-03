import { Hono } from 'hono'
import { postStockPricesHandler } from '../routes'

export const stockPricesHandler = new Hono().post(
  '/StockPrices',
  postStockPricesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
