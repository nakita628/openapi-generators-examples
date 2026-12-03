import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DriverStatusSchema } from '../components'

export const driverAtRestaurantHandler = new Hono().put(
  '/driver-at-restaurant',
  sValidator('json', DriverStatusSchema),
  (c) => { throw new Error('Not implemented') },
)
