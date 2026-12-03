import { Hono } from 'hono'
import { getSchemaIndexHandler } from '../routes'

export const schemaHandler = new Hono().get(
  '/schema/',
  getSchemaIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
