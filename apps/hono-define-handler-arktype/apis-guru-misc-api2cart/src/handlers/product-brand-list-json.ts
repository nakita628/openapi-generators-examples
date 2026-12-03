import { Hono } from 'hono'
import { getProductBrandListJsonHandler } from '../routes'

export const productBrandListJsonHandler = new Hono().get(
  '/product.brand.list.json',
  getProductBrandListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
