import { Hono } from 'hono'
import { getProductVariantListJsonHandler } from '../routes'

export const productVariantListJsonHandler = new Hono().get(
  '/product.variant.list.json',
  getProductVariantListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
