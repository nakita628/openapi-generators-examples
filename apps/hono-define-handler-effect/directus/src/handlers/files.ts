import { Hono } from 'hono'
import {
  getFilesHandler,
  postFilesHandler,
  deleteFilesHandler,
  patchFilesHandler,
  getFilesIdHandler,
  deleteFilesIdHandler,
  patchFilesIdHandler,
} from '../routes'

export const filesHandler = new Hono()
  .get(
    '/files',
    getFilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/files',
    postFilesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/files',
    deleteFilesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/files',
    patchFilesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:id',
    getFilesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/files/:id',
    deleteFilesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/files/:id',
    patchFilesIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
