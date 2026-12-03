import { Hono } from 'hono'
import {
  putExportsIndexHandler,
  postExportsIndexHandler,
  getExportsExportIdIndexHandler,
  putExportsExportIdIndexHandler,
  deleteExportsExportIdIndexHandler,
} from '../routes'

export const exportsHandler = new Hono()
  .put(
    '/exports/',
    putExportsIndexHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/exports/',
    postExportsIndexHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/exports/:exportId/',
    getExportsExportIdIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/exports/:exportId/',
    putExportsExportIdIndexHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/exports/:exportId/',
    deleteExportsExportIdIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
