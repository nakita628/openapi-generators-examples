import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { DriverStatusSchema } from '../components'

export const driverAtDeliveryAddressHandler = new Hono().put(
  '/driver-at-delivery-address',
  describeRoute({
    description: 'Driver at delivery address',
    responses: { '200': { description: 'OK' } },
    summary: 'Driver at delivery address',
    tags: ['Order Delivery Webhooks', 'publicly-accessible'],
  }),
  validator('json', DriverStatusSchema),
  (c) => { throw new Error('Not implemented') },
)
