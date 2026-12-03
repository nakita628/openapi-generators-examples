import { Hono } from 'hono'
import { getOrderShipmentInfoJsonHandler } from '../routes'

export const orderShipmentInfoJsonHandler = new Hono().get(
  '/order.shipment.info.json',
  getOrderShipmentInfoJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
