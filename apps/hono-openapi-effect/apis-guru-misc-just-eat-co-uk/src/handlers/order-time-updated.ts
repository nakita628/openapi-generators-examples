import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { OrderTimeUpdatedSchema } from '../components'

export const orderTimeUpdatedHandler = new Hono().post(
  '/order-time-updated',
  describeRoute({
    description:
      'Callback to notify recipients that there has been a change to the restaurant order times for a given day and service type',
    responses: { '200': { description: 'OK' } },
    summary: 'Order time updated',
    tags: ['Restaurant Webhooks', 'publicly-accessible'],
  }),
  validator('json', Schema.toStandardSchemaV1(OrderTimeUpdatedSchema)),
  (c) => { throw new Error('Not implemented') },
)
