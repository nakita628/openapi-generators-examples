import { Hono } from 'hono'
import { putDriverAssignedToDeliveryHandler } from '../routes'

export const driverAssignedToDeliveryHandler = new Hono().put(
  '/driver-assigned-to-delivery',
  putDriverAssignedToDeliveryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
