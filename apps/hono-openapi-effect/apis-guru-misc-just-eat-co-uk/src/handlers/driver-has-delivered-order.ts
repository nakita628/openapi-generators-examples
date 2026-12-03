import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DriverStatusSchema } from '../components'

export const driverHasDeliveredOrderHandler = new Hono().put(
  '/driver-has-delivered-order',
  describeRoute({
    description: 'Driver has delivered order',
    responses: { '200': { description: 'OK' } },
    summary: 'Driver has delivered order',
    tags: ['Order Delivery Webhooks', 'publicly-accessible'],
  }),
  validator('json', Schema.toStandardSchemaV1(DriverStatusSchema)),
  (c) => { throw new Error('Not implemented') },
)
