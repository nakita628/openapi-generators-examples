import { Hono } from 'hono'
import { putDriverOnTheirWayToDeliveryAddressHandler } from '../routes'

export const driverOnTheirWayToDeliveryAddressHandler = new Hono().put(
  '/driver-on-their-way-to-delivery-address',
  putDriverOnTheirWayToDeliveryAddressHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
