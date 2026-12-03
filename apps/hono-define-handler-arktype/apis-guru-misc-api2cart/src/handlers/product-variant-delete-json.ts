import { Hono } from 'hono'
import { deleteProductVariantDeleteJsonHandler } from '../routes'

export const productVariantDeleteJsonHandler = new Hono().delete(
  '/product.variant.delete.json',
  deleteProductVariantDeleteJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
