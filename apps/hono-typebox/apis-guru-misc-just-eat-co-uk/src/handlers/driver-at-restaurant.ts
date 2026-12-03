import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DriverStatusSchema } from '../components'

export const driverAtRestaurantHandler = new Hono().put(
  '/driver-at-restaurant',
  tbValidator('json', DriverStatusSchema),
  (c) => { throw new Error('Not implemented') },
)
