import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSEvents.DescribeApiDestination'),
    }),
  ),
  validator('json', DescribeApiDestinationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
