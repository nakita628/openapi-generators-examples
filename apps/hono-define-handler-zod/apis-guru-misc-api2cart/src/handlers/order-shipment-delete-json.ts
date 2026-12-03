import { Hono } from 'hono'
import { deleteOrderShipmentDeleteJsonHandler } from '../routes'

export const orderShipmentDeleteJsonHandler = new Hono().delete(
  '/order.shipment.delete.json',
  deleteOrderShipmentDeleteJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
