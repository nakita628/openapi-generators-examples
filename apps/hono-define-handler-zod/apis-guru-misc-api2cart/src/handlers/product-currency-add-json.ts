import { Hono } from 'hono'
import { postProductCurrencyAddJsonHandler } from '../routes'

export const productCurrencyAddJsonHandler = new Hono().post(
  '/product.currency.add.json',
  postProductCurrencyAddJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
