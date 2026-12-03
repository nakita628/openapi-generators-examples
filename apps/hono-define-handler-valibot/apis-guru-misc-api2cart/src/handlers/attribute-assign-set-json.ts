import { Hono } from 'hono'
import { postAttributeAssignSetJsonHandler } from '../routes'

export const attributeAssignSetJsonHandler = new Hono().post(
  '/attribute.assign.set.json',
  postAttributeAssignSetJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
