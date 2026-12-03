import { Hono } from 'hono'
import { postCropImageHandler } from '../routes'

export const cropImageHandler = new Hono().post(
  '/CropImage',
  postCropImageHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
