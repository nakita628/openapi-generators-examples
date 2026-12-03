import { Hono } from 'hono'
import { deleteProductVariantImageDeleteJsonHandler } from '../routes'

export const productVariantImageDeleteJsonHandler = new Hono().delete(
  '/product.variant.image.delete.json',
  deleteProductVariantImageDeleteJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
