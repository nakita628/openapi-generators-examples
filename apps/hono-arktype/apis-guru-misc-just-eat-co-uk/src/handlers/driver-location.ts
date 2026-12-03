import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DriverLocationSchema } from '../components'

export const driverLocationHandler = new Hono().put(
  '/driver-location',
  sValidator('json', DriverLocationSchema),
  (c) => { throw new Error('Not implemented') },
)
