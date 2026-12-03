import { Hono } from 'hono'
import { getUploadsPresignHandler } from '../routes'

export const uploadsHandler = new Hono().get(
  '/uploads/presign',
  getUploadsPresignHandler(async (c) => { throw new Error('Not implemented') }),
)
