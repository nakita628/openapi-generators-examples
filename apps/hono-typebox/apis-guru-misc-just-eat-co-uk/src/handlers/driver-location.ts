import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DriverLocationSchema } from '../components'

export const driverLocationHandler = new Hono().put(
  '/driver-location',
  tbValidator('json', DriverLocationSchema),
  (c) => { throw new Error('Not implemented') },
)
