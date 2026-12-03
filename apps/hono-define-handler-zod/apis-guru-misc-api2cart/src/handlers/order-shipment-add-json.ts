import { Hono } from 'hono'
import { postOrderShipmentAddJsonHandler } from '../routes'

export const orderShipmentAddJsonHandler = new Hono().post(
  '/order.shipment.add.json',
  postOrderShipmentAddJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
