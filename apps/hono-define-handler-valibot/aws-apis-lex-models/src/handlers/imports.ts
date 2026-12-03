import { Hono } from 'hono'
import { getImportsImportIdHandler, postImportsIndexHandler } from '../routes'

export const importsHandler = new Hono()
  .get(
    '/imports/:importId',
    getImportsImportIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/imports/',
    postImportsIndexHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
