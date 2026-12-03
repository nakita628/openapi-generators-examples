import { Hono } from 'hono'
import { postDeviceDetectHandler } from '../routes'

export const deviceHandler = new Hono().post(
  '/device/detect',
  postDeviceDetectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
