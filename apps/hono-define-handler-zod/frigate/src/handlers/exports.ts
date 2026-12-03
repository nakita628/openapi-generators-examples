import { Hono } from 'hono'
import {
  getExportsHandler,
  postExportsBatchHandler,
  getExportsExportIdHandler,
  postExportsDeleteHandler,
  postExportsReassignHandler,
} from '../routes'

export const exportsHandler = new Hono()
  .get(
    '/exports',
    getExportsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/exports/batch',
    postExportsBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/exports/:export_id',
    getExportsExportIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/exports/delete',
    postExportsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/exports/reassign',
    postExportsReassignHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
