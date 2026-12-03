import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OrderShipmentUpdateSchema } from '../components'

export const orderShipmentUpdateJsonHandler = new Hono().put(
  '/order.shipment.update.json',
  sValidator('json', Schema.toStandardSchemaV1(OrderShipmentUpdateSchema)),
  (c) => { throw new Error('Not implemented') },
)
