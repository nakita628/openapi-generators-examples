import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OrderShipmentTrackingAddSchema } from '../components'

export const orderShipmentTrackingAddJsonHandler = new Hono().post(
  '/order.shipment.tracking.add.json',
  sValidator('json', Schema.toStandardSchemaV1(OrderShipmentTrackingAddSchema)),
  (c) => { throw new Error('Not implemented') },
)
