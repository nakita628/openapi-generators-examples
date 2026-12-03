import { Hono } from 'hono'
import { putDriverHasDeliveredOrderHandler } from '../routes'

export const driverHasDeliveredOrderHandler = new Hono().put(
  '/driver-has-delivered-order',
  putDriverHasDeliveredOrderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
