import { Hono } from 'hono'
import { getAttributeCountJsonHandler } from '../routes'

export const attributeCountJsonHandler = new Hono().get(
  '/attribute.count.json',
  getAttributeCountJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
