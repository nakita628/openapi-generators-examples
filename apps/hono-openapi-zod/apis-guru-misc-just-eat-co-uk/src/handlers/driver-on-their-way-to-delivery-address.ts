import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { DriverStatusSchema } from '../components'

export const driverOnTheirWayToDeliveryAddressHandler = new Hono().put(
  '/driver-on-their-way-to-delivery-address',
  describeRoute({
    description: 'Driver on their way to delivery address',
    responses: { '200': { description: 'OK' } },
    summary: 'Driver on their way to delivery address',
    tags: ['Order Delivery Webhooks', 'publicly-accessible'],
  }),
  validator('json', DriverStatusSchema),
  (c) => { throw new Error('Not implemented') },
)
