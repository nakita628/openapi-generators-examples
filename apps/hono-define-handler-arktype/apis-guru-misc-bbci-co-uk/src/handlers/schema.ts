import { Hono } from 'hono'
import { getSchemaIblJsonHandler } from '../routes'

export const schemaHandler = new Hono().get(
  '/schema/ibl.json',
  getSchemaIblJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
