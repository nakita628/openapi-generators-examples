import { Hono } from 'hono'
import { getDocsSchemaIndexHandler } from '../routes'

export const docsHandler = new Hono().get(
  '/docs/schema/',
  getDocsSchemaIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
