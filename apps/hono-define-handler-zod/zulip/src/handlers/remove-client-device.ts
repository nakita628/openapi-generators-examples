import { Hono } from 'hono'
import { postRemoveClientDeviceHandler } from '../routes'

export const removeClientDeviceHandler = new Hono().post(
  '/remove_client_device',
  postRemoveClientDeviceHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
