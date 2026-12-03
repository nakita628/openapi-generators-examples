import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DriverStatusSchema } from '../components'

export const driverHasDeliveredOrderHandler = new Hono().put(
  '/driver-has-delivered-order',
  tbValidator('json', DriverStatusSchema),
  (c) => { throw new Error('Not implemented') },
)
