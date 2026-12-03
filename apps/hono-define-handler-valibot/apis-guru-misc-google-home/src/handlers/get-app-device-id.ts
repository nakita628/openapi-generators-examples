import { Hono } from 'hono'
import { postGetAppDeviceIdHandler } from '../routes'

export const getAppDeviceIdHandler = new Hono().post(
  '/get_app_device_id',
  postGetAppDeviceIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
