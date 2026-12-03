import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  DescribeQueriesResponseSchema,
  DescribeQueriesRequestSchema,
} from '../components'

export const xAmzTargetLogs20140328DescribeQueriesHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DescribeQueries',
  describeRoute({
    operationId: 'DescribeQueries',
    description:
      'Returns a list of CloudWatch Logs Insights queries that are scheduled, running, or have been run recently in this account. You can request all queries or limit it to queries of a specific log group or queries with a certain status.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeQueriesResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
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
      'x-amz-target': "'Logs_20140328.DescribeQueries'",
    }),
  ),
  validator('json', DescribeQueriesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
