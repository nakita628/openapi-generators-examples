import { Hono } from 'hono'
import { postFilesCommentsDeleteHandler } from '../routes'

export const filesCommentsDeleteHandler = new Hono().post(
  '/files.comments.delete',
  postFilesCommentsDeleteHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
