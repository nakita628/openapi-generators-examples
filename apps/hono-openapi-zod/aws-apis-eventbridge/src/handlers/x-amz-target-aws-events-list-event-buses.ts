import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSEvents.ListEventBuses'),
    }),
  ),
  validator('json', ListEventBusesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
