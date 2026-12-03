import { Hono } from 'hono'
import { getProductListJsonHandler } from '../routes'

export const productListJsonHandler = new Hono().get(
  '/product.list.json',
  getProductListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
