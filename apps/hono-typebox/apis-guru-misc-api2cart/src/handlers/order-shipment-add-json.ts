import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { OrderShipmentAddSchema } from '../components'

export const orderShipmentAddJsonHandler = new Hono().post(
  '/order.shipment.add.json',
  tbValidator('json', OrderShipmentAddSchema),
  (c) => { throw new Error('Not implemented') },
)
