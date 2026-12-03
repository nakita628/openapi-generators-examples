import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalExceptionSchema,
  ListApiDestinationsResponseSchema,
  ListApiDestinationsRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsListApiDestinationsHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListApiDestinations',
  describeRoute({
    operationId: 'ListApiDestinations',
    description: 'Retrieves a list of API destination in the account in the current Region.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListApiDestinationsResponseSchema) } },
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
      'x-amz-target': "'AWSEvents.ListApiDestinations'",
    }),
  ),
  validator('json', ListApiDestinationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
