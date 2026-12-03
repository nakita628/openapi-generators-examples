import { Hono } from 'hono'
import { postAttributeAssignGroupJsonHandler } from '../routes'

export const attributeAssignGroupJsonHandler = new Hono().post(
  '/attribute.assign.group.json',
  postAttributeAssignGroupJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
