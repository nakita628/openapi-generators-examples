import { Hono } from 'hono'
import { getImportErrorsHandler, getImportErrorsImportErrorIdHandler } from '../routes'

export const importErrorsHandler = new Hono()
  .get(
    '/importErrors',
    getImportErrorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/importErrors/:import_error_id',
    getImportErrorsImportErrorIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
