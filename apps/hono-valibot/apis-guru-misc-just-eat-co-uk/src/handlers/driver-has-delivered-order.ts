import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DriverStatusSchema } from '../components'

export const driverHasDeliveredOrderHandler = new Hono().put(
  '/driver-has-delivered-order',
  sValidator('json', DriverStatusSchema),
  (c) => { throw new Error('Not implemented') },
)
