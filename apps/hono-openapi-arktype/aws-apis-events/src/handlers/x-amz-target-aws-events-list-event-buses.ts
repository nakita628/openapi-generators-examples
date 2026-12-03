import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalExceptionSchema,
  ListEventBusesResponseSchema,
  ListEventBusesRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsListEventBusesHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListEventBuses',
  describeRoute({
    operationId: 'ListEventBuses',
    description:
      'Lists all the event buses in your account, including the default event bus, custom event buses, and partner event buses.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListEventBusesResponseSchema) } },
      },
      '480': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSEvents.ListEventBuses'",
    }),
  ),
  validator('json', ListEventBusesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
