import { Hono } from 'hono'
import { getAttributeInfoJsonHandler } from '../routes'

export const attributeInfoJsonHandler = new Hono().get(
  '/attribute.info.json',
  getAttributeInfoJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
