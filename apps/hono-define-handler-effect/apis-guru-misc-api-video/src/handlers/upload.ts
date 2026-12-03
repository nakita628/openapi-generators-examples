import { Hono } from 'hono'
import { postUploadHandler } from '../routes'

export const uploadHandler = new Hono().post(
  '/upload',
  postUploadHandler(async (c, { query, header, form }) => { throw new Error('Not implemented') }),
)
