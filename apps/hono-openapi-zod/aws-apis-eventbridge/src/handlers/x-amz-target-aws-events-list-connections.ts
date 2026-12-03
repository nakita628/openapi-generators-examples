import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalExceptionSchema,
  ListConnectionsResponseSchema,
  ListConnectionsRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsListConnectionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListConnections',
  describeRoute({
    operationId: 'ListConnections',
    description: 'Retrieves a list of connections from the account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListConnectionsResponseSchema) } },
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
      'x-amz-target': z.literal('AWSEvents.ListConnections'),
    }),
  ),
  validator('json', ListConnectionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
