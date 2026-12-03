import { Hono } from 'hono'
import { postAttributeUnassignGroupJsonHandler } from '../routes'

export const attributeUnassignGroupJsonHandler = new Hono().post(
  '/attribute.unassign.group.json',
  postAttributeUnassignGroupJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
