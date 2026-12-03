import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSEvents.ListConnections'),
    }),
  ),
  validator('json', ListConnectionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
