import { Hono } from 'hono'
import { getAttributeAttributesetListJsonHandler } from '../routes'

export const attributeAttributesetListJsonHandler = new Hono().get(
  '/attribute.attributeset.list.json',
  getAttributeAttributesetListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
