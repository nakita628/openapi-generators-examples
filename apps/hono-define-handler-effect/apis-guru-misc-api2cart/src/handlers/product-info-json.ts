import { Hono } from 'hono'
import { getProductInfoJsonHandler } from '../routes'

export const productInfoJsonHandler = new Hono().get(
  '/product.info.json',
  getProductInfoJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
