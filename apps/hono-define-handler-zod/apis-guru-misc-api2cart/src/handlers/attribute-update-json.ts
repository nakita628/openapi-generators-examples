import { Hono } from 'hono'
import { postAttributeUpdateJsonHandler } from '../routes'

export const attributeUpdateJsonHandler = new Hono().post(
  '/attribute.update.json',
  postAttributeUpdateJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
