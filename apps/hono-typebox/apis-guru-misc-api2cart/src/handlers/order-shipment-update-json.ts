import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { OrderShipmentUpdateSchema } from '../components'

export const orderShipmentUpdateJsonHandler = new Hono().put(
  '/order.shipment.update.json',
  tbValidator('json', OrderShipmentUpdateSchema),
  (c) => { throw new Error('Not implemented') },
)
