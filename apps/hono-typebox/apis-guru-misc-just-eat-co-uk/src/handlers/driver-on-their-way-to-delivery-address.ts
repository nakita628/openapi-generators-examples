import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DriverStatusSchema } from '../components'

export const driverOnTheirWayToDeliveryAddressHandler = new Hono().put(
  '/driver-on-their-way-to-delivery-address',
  tbValidator('json', DriverStatusSchema),
  (c) => { throw new Error('Not implemented') },
)
