import { Hono } from 'hono'
import { postRegisterClientDeviceHandler } from '../routes'

export const registerClientDeviceHandler = new Hono().post(
  '/register_client_device',
  postRegisterClientDeviceHandler(async (c) => { throw new Error('Not implemented') }),
)
