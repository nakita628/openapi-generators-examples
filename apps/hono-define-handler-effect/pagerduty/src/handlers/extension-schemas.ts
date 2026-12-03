import { Hono } from 'hono'
import { getExtensionSchemasHandler, getExtensionSchemasIdHandler } from '../routes'

export const extensionSchemasHandler = new Hono()
  .get(
    '/extension_schemas',
    getExtensionSchemasHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extension_schemas/:id',
    getExtensionSchemasIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
