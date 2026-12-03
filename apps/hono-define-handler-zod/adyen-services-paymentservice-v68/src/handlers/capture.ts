import { Hono } from 'hono'
import { postCaptureHandler } from '../routes'

export const captureHandler = new Hono().post(
  '/capture',
  postCaptureHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
