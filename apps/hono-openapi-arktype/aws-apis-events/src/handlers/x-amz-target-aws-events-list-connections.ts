import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSEvents.ListConnections'",
    }),
  ),
  validator('json', ListConnectionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
