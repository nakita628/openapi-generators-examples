import { Hono } from 'hono'
import { postDeviceAuthorizationHandler } from '../routes'

export const deviceAuthorizationHandler = new Hono().post(
  '/device_authorization',
  postDeviceAuthorizationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
