import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSEvents.ListApiDestinations'),
    }),
  ),
  validator('json', ListApiDestinationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
