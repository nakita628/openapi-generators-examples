import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DeviceFeaturesSchema } from '../components'

export const deviceHandler = new Hono().post(
  '/device/detect',
  sValidator('json', Schema.toStandardSchemaV1(DeviceFeaturesSchema)),
  (c) => { throw new Error('Not implemented') },
)
