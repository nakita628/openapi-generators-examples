import { Hono } from 'hono'
import { postProductTaxAddJsonHandler } from '../routes'

export const productTaxAddJsonHandler = new Hono().post(
  '/product.tax.add.json',
  postProductTaxAddJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
