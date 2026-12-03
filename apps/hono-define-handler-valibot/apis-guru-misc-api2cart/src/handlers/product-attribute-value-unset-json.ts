import { Hono } from 'hono'
import { postProductAttributeValueUnsetJsonHandler } from '../routes'

export const productAttributeValueUnsetJsonHandler = new Hono().post(
  '/product.attribute.value.unset.json',
  postProductAttributeValueUnsetJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
