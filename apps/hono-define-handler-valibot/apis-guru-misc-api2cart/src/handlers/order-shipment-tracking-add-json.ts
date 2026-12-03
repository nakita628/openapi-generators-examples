import { Hono } from 'hono'
import { postOrderShipmentTrackingAddJsonHandler } from '../routes'

export const orderShipmentTrackingAddJsonHandler = new Hono().post(
  '/order.shipment.tracking.add.json',
  postOrderShipmentTrackingAddJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
