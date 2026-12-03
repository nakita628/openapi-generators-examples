import { Hono } from 'hono'
import { putDeliveryFailedHandler } from '../routes'

export const deliveryFailedHandler = new Hono().put(
  '/delivery-failed',
  putDeliveryFailedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
