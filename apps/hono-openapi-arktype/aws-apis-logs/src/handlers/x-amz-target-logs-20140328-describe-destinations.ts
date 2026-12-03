import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'limit?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'Logs_20140328.DescribeDestinations'",
    }),
  ),
  validator('json', DescribeDestinationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
