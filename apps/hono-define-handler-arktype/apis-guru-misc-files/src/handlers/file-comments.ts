import { Hono } from 'hono'
import {
  postFileCommentsHandler,
  getFileCommentsFilesPathHandler,
  deleteFileCommentsIdHandler,
  patchFileCommentsIdHandler,
} from '../routes'

export const fileCommentsHandler = new Hono()
  .post(
    '/file_comments',
    postFileCommentsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/file_comments/files/:path',
    getFileCommentsFilesPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/file_comments/:id',
    deleteFileCommentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/file_comments/:id',
    patchFileCommentsIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
