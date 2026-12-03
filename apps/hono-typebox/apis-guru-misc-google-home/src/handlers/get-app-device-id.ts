import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AppDeviceIDRequestSchema } from '../components'

export const getAppDeviceIdHandler = new Hono().post(
  '/get_app_device_id',
  tbValidator('json', AppDeviceIDRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
