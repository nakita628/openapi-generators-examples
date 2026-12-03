import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { OrderShipmentAddSchema } from '../components'

export const orderShipmentAddJsonHandler = new Hono().post(
  '/order.shipment.add.json',
  sValidator('json', OrderShipmentAddSchema),
  (c) => { throw new Error('Not implemented') },
)
