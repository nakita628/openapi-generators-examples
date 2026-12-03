import { Hono } from 'hono'
import { postImportExportedHandler, postImportOpenapiHandler } from '../routes'

export const importHandler = new Hono()
  .post(
    '/import/exported',
    postImportExportedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/import/openapi',
    postImportOpenapiHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
