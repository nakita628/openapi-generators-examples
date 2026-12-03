import { Hono } from 'hono'
import {
  getFilesHandler,
  postFilesHandler,
  getFilesIdHandler,
  putFilesIdHandler,
  deleteFilesIdHandler,
  getFilesIdDownloadHandler,
  getFilesIdDownloadExtensionHandler,
} from '../routes'

export const filesHandler = new Hono()
  .get(
    '/files',
    getFilesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/files',
    postFilesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:id',
    getFilesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/files/:id',
    putFilesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/files/:id',
    deleteFilesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:id/download',
    getFilesIdDownloadHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:id/download:extension',
    getFilesIdDownloadExtensionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
