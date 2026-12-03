import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DriverStatusSchema } from '../components'

export const driverAssignedToDeliveryHandler = new Hono().put(
  '/driver-assigned-to-delivery',
  tbValidator('json', DriverStatusSchema),
  (c) => { throw new Error('Not implemented') },
)
