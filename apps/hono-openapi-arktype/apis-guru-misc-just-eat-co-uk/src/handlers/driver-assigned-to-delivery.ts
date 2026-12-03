import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { DriverStatusSchema } from '../components'

export const driverAssignedToDeliveryHandler = new Hono().put(
  '/driver-assigned-to-delivery',
  describeRoute({
    description: 'Driver Assigned to Delivery',
    responses: { '200': { description: 'OK' } },
    summary: 'Driver Assigned to Delivery',
    tags: ['Order Delivery Webhooks', 'publicly-accessible'],
  }),
  validator('json', DriverStatusSchema),
  (c) => { throw new Error('Not implemented') },
)
