import { Hono } from 'hono'
import { getSchemaHandler } from '../routes'

export const schemaHandler = new Hono().get(
  '/schema',
  getSchemaHandler(async (c) => { throw new Error('Not implemented') }),
)
