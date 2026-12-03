import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OrderShipmentAddSchema } from '../components'

export const orderShipmentAddJsonHandler = new Hono().post(
  '/order.shipment.add.json',
  sValidator('json', Schema.toStandardSchemaV1(OrderShipmentAddSchema)),
  (c) => { throw new Error('Not implemented') },
)
