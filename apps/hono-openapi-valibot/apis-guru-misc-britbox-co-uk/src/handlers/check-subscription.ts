import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ServiceErrorSchema, SubscriptionDetailsSchema } from '../components'

export const checkSubscriptionHandler = new Hono().get(
  '/check-subscription/:id',
  describeRoute({
    description: 'Returns the details of subscription data for a user with specified id.',
    operationId: 'getSubscriptionData',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(SubscriptionDetailsSchema) } },
        description: 'The data requested',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Bad request.',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Not found.',
      },
      '415': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Unsupported Media Type',
      },
      '500': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Internal server error.',
      },
      default: {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Service error.',
      },
    },
    tags: ['support'],
  }),
  validator('param', v.object({ id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
