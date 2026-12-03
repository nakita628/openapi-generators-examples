import { Hono } from 'hono'
import { getProductVariantInfoJsonHandler } from '../routes'

export const productVariantInfoJsonHandler = new Hono().get(
  '/product.variant.info.json',
  getProductVariantInfoJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
