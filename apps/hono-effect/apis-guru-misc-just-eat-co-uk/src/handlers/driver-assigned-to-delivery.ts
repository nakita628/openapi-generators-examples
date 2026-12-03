import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DriverStatusSchema } from '../components'

export const driverAssignedToDeliveryHandler = new Hono().put(
  '/driver-assigned-to-delivery',
  sValidator('json', Schema.toStandardSchemaV1(DriverStatusSchema)),
  (c) => { throw new Error('Not implemented') },
)
