import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  ServiceUnavailableExceptionSchema,
  DescribeDestinationsResponseSchema,
  DescribeDestinationsRequestSchema,
} from '../components'

export const xAmzTargetLogs20140328DescribeDestinationsHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DescribeDestinations',
  describeRoute({
    operationId: 'DescribeDestinations',
    description: 'Lists all your destinations. The results are ASCII-sorted by destination name.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeDestinationsResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ limit: v.string(), nextToken: v.string() }))),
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
      'x-amz-target': v.literal('Logs_20140328.DescribeDestinations'),
    }),
  ),
  validator('json', DescribeDestinationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
