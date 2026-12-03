import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DriverStatusSchema } from '../components'

export const driverAtRestaurantHandler = new Hono().put(
  '/driver-at-restaurant',
  describeRoute({
    description: 'Driver at restaurant',
    responses: { '200': { description: 'OK' } },
    summary: 'Driver at restaurant',
    tags: ['Order Delivery Webhooks', 'publicly-accessible'],
  }),
  validator('json', Schema.toStandardSchemaV1(DriverStatusSchema)),
  (c) => { throw new Error('Not implemented') },
)
