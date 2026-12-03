import { Hono } from 'hono'
import { postResizeImageHandler } from '../routes'

export const resizeImageHandler = new Hono().post(
  '/ResizeImage',
  postResizeImageHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
