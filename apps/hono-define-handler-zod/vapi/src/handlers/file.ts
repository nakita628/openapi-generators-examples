import { Hono } from 'hono'
import {
  getFileHandler,
  postFileHandler,
  getFileIdHandler,
  deleteFileIdHandler,
  patchFileIdHandler,
} from '../routes'

export const fileHandler = new Hono()
  .get(
    '/file',
    getFileHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/file',
    postFileHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/file/:id',
    getFileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/file/:id',
    deleteFileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/file/:id',
    patchFileIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
