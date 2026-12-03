import { Hono } from 'hono'
import { postImageResizeHandler } from '../routes'

export const imageResizeHandler = new Hono().post(
  '/image-resize',
  postImageResizeHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
