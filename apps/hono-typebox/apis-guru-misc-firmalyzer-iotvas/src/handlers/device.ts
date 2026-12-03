import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DeviceFeaturesSchema } from '../components'

export const deviceHandler = new Hono().post(
  '/device/detect',
  tbValidator('json', DeviceFeaturesSchema),
  (c) => { throw new Error('Not implemented') },
)
