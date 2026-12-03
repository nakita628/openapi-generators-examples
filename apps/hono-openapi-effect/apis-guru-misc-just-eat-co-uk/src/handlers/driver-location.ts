import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DriverLocationSchema } from '../components'

export const driverLocationHandler = new Hono().put(
  '/driver-location',
  describeRoute({
    description: 'Driver Location',
    responses: { '200': { description: 'OK' } },
    summary: 'Driver Location',
    tags: ['Order Delivery Webhooks', 'publicly-accessible'],
  }),
  validator('json', Schema.toStandardSchemaV1(DriverLocationSchema)),
  (c) => { throw new Error('Not implemented') },
)
