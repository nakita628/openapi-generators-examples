import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DriverStatusSchema } from '../components'

export const driverAssignedToDeliveryHandler = new Hono().put(
  '/driver-assigned-to-delivery',
  sValidator('json', DriverStatusSchema),
  (c) => { throw new Error('Not implemented') },
)
