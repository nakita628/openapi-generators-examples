import { Hono } from 'hono'
import {
  getFilesPathHandler,
  postFilesPathHandler,
  deleteFilesPathHandler,
  patchFilesPathHandler,
} from '../routes'

export const filesHandler = new Hono()
  .get(
    '/files/:path',
    getFilesPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/files/:path',
    postFilesPathHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/files/:path',
    deleteFilesPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/files/:path',
    patchFilesPathHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
