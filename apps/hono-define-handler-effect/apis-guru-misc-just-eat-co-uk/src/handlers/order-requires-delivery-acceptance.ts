import { Hono } from 'hono'
import { putOrderRequiresDeliveryAcceptanceHandler } from '../routes'

export const orderRequiresDeliveryAcceptanceHandler = new Hono().put(
  '/order-requires-delivery-acceptance',
  putOrderRequiresDeliveryAcceptanceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
