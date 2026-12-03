import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator(
    'query',
    z.object({ limit: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('Logs_20140328.DescribeDestinations'),
    }),
  ),
  validator('json', DescribeDestinationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
