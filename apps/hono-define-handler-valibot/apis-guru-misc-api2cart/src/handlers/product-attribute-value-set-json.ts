import { Hono } from 'hono'
import { postProductAttributeValueSetJsonHandler } from '../routes'

export const productAttributeValueSetJsonHandler = new Hono().post(
  '/product.attribute.value.set.json',
  postProductAttributeValueSetJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
