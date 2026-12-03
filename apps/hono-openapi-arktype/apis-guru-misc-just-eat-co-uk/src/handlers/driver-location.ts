import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { DriverLocationSchema } from '../components'

export const driverLocationHandler = new Hono().put(
  '/driver-location',
  describeRoute({
    description: 'Driver Location',
    responses: { '200': { description: 'OK' } },
    summary: 'Driver Location',
    tags: ['Order Delivery Webhooks', 'publicly-accessible'],
  }),
  validator('json', DriverLocationSchema),
  (c) => { throw new Error('Not implemented') },
)
