import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { OrderShipmentUpdateSchema } from '../components'

export const orderShipmentUpdateJsonHandler = new Hono().put(
  '/order.shipment.update.json',
  sValidator('json', OrderShipmentUpdateSchema),
  (c) => { throw new Error('Not implemented') },
)
