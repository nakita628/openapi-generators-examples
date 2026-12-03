import { Hono } from 'hono'
import { postImageWatermarkHandler } from '../routes'

export const imageWatermarkHandler = new Hono().post(
  '/image-watermark',
  postImageWatermarkHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
