import { Hono } from 'hono'
import { postFlipImageHandler } from '../routes'

export const flipImageHandler = new Hono().post(
  '/FlipImage',
  postFlipImageHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
