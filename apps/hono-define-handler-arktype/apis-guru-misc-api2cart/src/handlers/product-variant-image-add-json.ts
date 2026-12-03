import { Hono } from 'hono'
import { postProductVariantImageAddJsonHandler } from '../routes'

export const productVariantImageAddJsonHandler = new Hono().post(
  '/product.variant.image.add.json',
  postProductVariantImageAddJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
