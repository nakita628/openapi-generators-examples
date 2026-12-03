import { Hono } from 'hono'
import { getAttributeTypeListJsonHandler } from '../routes'

export const attributeTypeListJsonHandler = new Hono().get(
  '/attribute.type.list.json',
  getAttributeTypeListJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
