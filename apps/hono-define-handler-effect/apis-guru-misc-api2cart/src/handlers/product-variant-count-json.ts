import { Hono } from 'hono'
import { getProductVariantCountJsonHandler } from '../routes'

export const productVariantCountJsonHandler = new Hono().get(
  '/product.variant.count.json',
  getProductVariantCountJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
