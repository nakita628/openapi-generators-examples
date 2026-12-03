import { Hono } from 'hono'
import {
  getFilesHandler,
  postFilesHandler,
  getFilesByIdOrUrlHandler,
  getFilesDownloadHandler,
  postFilesUrlHandler,
} from '../routes'

export const filesHandler = new Hono()
  .get(
    '/files',
    getFilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/files',
    postFilesHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/byIdOrUrl',
    getFilesByIdOrUrlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/download',
    getFilesDownloadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/files/url',
    postFilesUrlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
