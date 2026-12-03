import { Hono } from 'hono'
import { postWatermarkImageHandler } from '../routes'

export const watermarkImageHandler = new Hono().post(
  '/WatermarkImage',
  postWatermarkImageHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
