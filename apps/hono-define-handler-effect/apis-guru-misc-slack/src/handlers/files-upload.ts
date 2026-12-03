import { Hono } from 'hono'
import { postFilesUploadHandler } from '../routes'

export const filesUploadHandler = new Hono().post(
  '/files.upload',
  postFilesUploadHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
