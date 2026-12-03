import { Hono } from 'hono'
import { putOrderIsReadyForPickupHandler } from '../routes'

export const orderIsReadyForPickupHandler = new Hono().put(
  '/order-is-ready-for-pickup',
  putOrderIsReadyForPickupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
