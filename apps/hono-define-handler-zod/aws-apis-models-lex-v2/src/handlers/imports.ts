import { Hono } from 'hono'
import {
  getImportsImportIdIndexHandler,
  deleteImportsImportIdIndexHandler,
  putImportsIndexHandler,
  postImportsIndexHandler,
} from '../routes'

export const importsHandler = new Hono()
  .get(
    '/imports/:importId/',
    getImportsImportIdIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/imports/:importId/',
    deleteImportsImportIdIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/imports/',
    putImportsIndexHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/imports/',
    postImportsIndexHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
