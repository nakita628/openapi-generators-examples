import { Hono } from 'hono'
import { getProductCountJsonHandler } from '../routes'

export const productCountJsonHandler = new Hono().get(
  '/product.count.json',
  getProductCountJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
