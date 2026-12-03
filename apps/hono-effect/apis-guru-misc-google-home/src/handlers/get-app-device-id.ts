import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AppDeviceIDRequestSchema } from '../components'

export const getAppDeviceIdHandler = new Hono().post(
  '/get_app_device_id',
  sValidator('json', Schema.toStandardSchemaV1(AppDeviceIDRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
