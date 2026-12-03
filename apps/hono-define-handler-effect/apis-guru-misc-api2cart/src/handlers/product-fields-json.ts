import { Hono } from 'hono'
import { getProductFieldsJsonHandler } from '../routes'

export const productFieldsJsonHandler = new Hono().get(
  '/product.fields.json',
  getProductFieldsJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
