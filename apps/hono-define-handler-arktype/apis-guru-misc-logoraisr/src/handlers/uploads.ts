import { Hono } from 'hono'
import { postUploadsIndexHandler } from '../routes'

export const uploadsHandler = new Hono().post(
  '/uploads/',
  postUploadsIndexHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
