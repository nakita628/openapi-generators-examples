import { Hono } from 'hono'
import { getAttributeListJsonHandler } from '../routes'

export const attributeListJsonHandler = new Hono().get(
  '/attribute.list.json',
  getAttributeListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
