import { Hono } from 'hono'
import { postAttributeUnassignSetJsonHandler } from '../routes'

export const attributeUnassignSetJsonHandler = new Hono().post(
  '/attribute.unassign.set.json',
  postAttributeUnassignSetJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
