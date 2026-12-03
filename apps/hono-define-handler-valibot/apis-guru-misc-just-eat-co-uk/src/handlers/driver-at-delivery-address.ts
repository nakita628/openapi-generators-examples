import { Hono } from 'hono'
import { putDriverAtDeliveryAddressHandler } from '../routes'

export const driverAtDeliveryAddressHandler = new Hono().put(
  '/driver-at-delivery-address',
  putDriverAtDeliveryAddressHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
