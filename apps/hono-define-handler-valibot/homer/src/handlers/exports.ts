import { Hono } from 'hono'
import {
  postExportsHandler,
  getExportsExportIdHandler,
  getExportsExportIdDownloadHandler,
} from '../routes'

export const exportsHandler = new Hono()
  .post(
    '/exports',
    postExportsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/exports/:exportId',
    getExportsExportIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/exports/:exportId/download',
    getExportsExportIdDownloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
