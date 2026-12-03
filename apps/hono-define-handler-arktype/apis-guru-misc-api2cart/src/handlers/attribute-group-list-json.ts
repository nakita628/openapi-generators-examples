import { Hono } from 'hono'
import { getAttributeGroupListJsonHandler } from '../routes'

export const attributeGroupListJsonHandler = new Hono().get(
  '/attribute.group.list.json',
  getAttributeGroupListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
