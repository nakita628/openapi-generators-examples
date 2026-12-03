import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DriverStatusSchema } from '../components'

export const driverOnTheirWayToDeliveryAddressHandler = new Hono().put(
  '/driver-on-their-way-to-delivery-address',
  sValidator('json', Schema.toStandardSchemaV1(DriverStatusSchema)),
  (c) => { throw new Error('Not implemented') },
)
