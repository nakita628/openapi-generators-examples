import { Hono } from 'hono'
import { postProductVariantAddJsonHandler } from '../routes'

export const productVariantAddJsonHandler = new Hono().post(
  '/product.variant.add.json',
  postProductVariantAddJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
