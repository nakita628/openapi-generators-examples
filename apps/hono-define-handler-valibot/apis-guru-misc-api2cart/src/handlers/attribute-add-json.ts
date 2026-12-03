import { Hono } from 'hono'
import { postAttributeAddJsonHandler } from '../routes'

export const attributeAddJsonHandler = new Hono().post(
  '/attribute.add.json',
  postAttributeAddJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
