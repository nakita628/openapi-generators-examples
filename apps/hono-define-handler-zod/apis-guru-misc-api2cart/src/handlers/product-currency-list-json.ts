import { Hono } from 'hono'
import { getProductCurrencyListJsonHandler } from '../routes'

export const productCurrencyListJsonHandler = new Hono().get(
  '/product.currency.list.json',
  getProductCurrencyListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
