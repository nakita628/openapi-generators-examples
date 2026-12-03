import { Hono } from 'hono'
import { getDocsHandler, getDocsOpenapiJsonHandler, getDocsHealthHandler } from '../routes'

export const docsHandler = new Hono()
  .get(
    '/docs',
    getDocsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/docs/openapi.json',
    getDocsOpenapiJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/docs/health',
    getDocsHealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
