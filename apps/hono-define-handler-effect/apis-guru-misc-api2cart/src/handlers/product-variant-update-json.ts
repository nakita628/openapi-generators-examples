import { Hono } from 'hono'
import { putProductVariantUpdateJsonHandler } from '../routes'

export const productVariantUpdateJsonHandler = new Hono().put(
  '/product.variant.update.json',
  putProductVariantUpdateJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
