import { Hono } from 'hono'
import { getOrderShipmentListJsonHandler } from '../routes'

export const orderShipmentListJsonHandler = new Hono().get(
  '/order.shipment.list.json',
  getOrderShipmentListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
