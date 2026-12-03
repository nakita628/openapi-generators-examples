import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { OrderShipmentTrackingAddSchema } from '../components'

export const orderShipmentTrackingAddJsonHandler = new Hono().post(
  '/order.shipment.tracking.add.json',
  tbValidator('json', OrderShipmentTrackingAddSchema),
  (c) => { throw new Error('Not implemented') },
)
