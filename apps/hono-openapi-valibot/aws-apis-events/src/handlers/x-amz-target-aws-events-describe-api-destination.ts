import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  InternalExceptionSchema,
  DescribeApiDestinationResponseSchema,
  DescribeApiDestinationRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsDescribeApiDestinationHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DescribeApiDestination',
  describeRoute({
    operationId: 'DescribeApiDestination',
    description: 'Retrieves details about an API destination.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeApiDestinationResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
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
      'x-amz-target': v.literal('AWSEvents.DescribeApiDestination'),
    }),
  ),
  validator('json', DescribeApiDestinationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
