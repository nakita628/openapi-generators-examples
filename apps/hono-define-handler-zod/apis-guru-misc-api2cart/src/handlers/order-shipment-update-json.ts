import { Hono } from 'hono'
import { putOrderShipmentUpdateJsonHandler } from '../routes'

export const orderShipmentUpdateJsonHandler = new Hono().put(
  '/order.shipment.update.json',
  putOrderShipmentUpdateJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
