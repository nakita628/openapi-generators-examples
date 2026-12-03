import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DriverStatusSchema } from '../components'

export const driverAtDeliveryAddressHandler = new Hono().put(
  '/driver-at-delivery-address',
  tbValidator('json', DriverStatusSchema),
  (c) => { throw new Error('Not implemented') },
)
