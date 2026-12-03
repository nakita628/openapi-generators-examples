import { Hono } from 'hono'
import { postUploadsJsonHandler } from '../routes'

export const uploadsJsonHandler = new Hono().post(
  '/uploads.json',
  postUploadsJsonHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
