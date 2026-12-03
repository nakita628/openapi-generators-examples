import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DriverStatusSchema } from '../components'

export const driverAtDeliveryAddressHandler = new Hono().put(
  '/driver-at-delivery-address',
  sValidator('json', DriverStatusSchema),
  (c) => { throw new Error('Not implemented') },
)
