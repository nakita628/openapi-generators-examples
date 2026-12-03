import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DeviceFeaturesSchema } from '../components'

export const deviceHandler = new Hono().post(
  '/device/detect',
  sValidator('json', DeviceFeaturesSchema),
  (c) => { throw new Error('Not implemented') },
)
