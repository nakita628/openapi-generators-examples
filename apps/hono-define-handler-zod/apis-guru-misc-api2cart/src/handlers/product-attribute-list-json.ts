import { Hono } from 'hono'
import { getProductAttributeListJsonHandler } from '../routes'

export const productAttributeListJsonHandler = new Hono().get(
  '/product.attribute.list.json',
  getProductAttributeListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
