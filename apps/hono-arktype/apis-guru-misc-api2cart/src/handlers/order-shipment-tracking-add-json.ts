import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { OrderShipmentTrackingAddSchema } from '../components'

export const orderShipmentTrackingAddJsonHandler = new Hono().post(
  '/order.shipment.tracking.add.json',
  sValidator('json', OrderShipmentTrackingAddSchema),
  (c) => { throw new Error('Not implemented') },
)
