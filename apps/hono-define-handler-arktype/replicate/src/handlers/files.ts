import { Hono } from 'hono'
import {
  getFilesHandler,
  postFilesHandler,
  getFilesFileIdHandler,
  deleteFilesFileIdHandler,
  getFilesFileIdDownloadHandler,
} from '../routes'

export const filesHandler = new Hono()
  .get(
    '/files',
    getFilesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/files',
    postFilesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:file_id',
    getFilesFileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/files/:file_id',
    deleteFilesFileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:file_id/download',
    getFilesFileIdDownloadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
