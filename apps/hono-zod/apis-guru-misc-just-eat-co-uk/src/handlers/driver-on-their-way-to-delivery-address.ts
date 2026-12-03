import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DriverStatusSchema } from '../components'

export const driverOnTheirWayToDeliveryAddressHandler = new Hono().put(
  '/driver-on-their-way-to-delivery-address',
  sValidator('json', DriverStatusSchema),
  (c) => { throw new Error('Not implemented') },
)
