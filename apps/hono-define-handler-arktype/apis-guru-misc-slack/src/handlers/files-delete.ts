import { Hono } from 'hono'
import { postFilesDeleteHandler } from '../routes'

export const filesDeleteHandler = new Hono().post(
  '/files.delete',
  postFilesDeleteHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
