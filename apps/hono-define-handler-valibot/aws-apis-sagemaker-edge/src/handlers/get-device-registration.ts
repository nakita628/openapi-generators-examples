import { Hono } from 'hono'
import { postGetDeviceRegistrationHandler } from '../routes'

export const getDeviceRegistrationHandler = new Hono().post(
  '/GetDeviceRegistration',
  postGetDeviceRegistrationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
