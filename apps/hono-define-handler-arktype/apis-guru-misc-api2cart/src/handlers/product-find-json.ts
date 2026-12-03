import { Hono } from 'hono'
import { getProductFindJsonHandler } from '../routes'

export const productFindJsonHandler = new Hono().get(
  '/product.find.json',
  getProductFindJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
