import { Hono } from 'hono'
import { postRotateImageHandler } from '../routes'

export const rotateImageHandler = new Hono().post(
  '/RotateImage',
  postRotateImageHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
