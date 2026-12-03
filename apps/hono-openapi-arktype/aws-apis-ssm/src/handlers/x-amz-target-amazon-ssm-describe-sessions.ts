import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  InvalidNextTokenSchema,
  InvalidFilterKeySchema,
  DescribeSessionsResponseSchema,
  DescribeSessionsRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeSessionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeSessions',
  describeRoute({
    operationId: 'DescribeSessions',
    description:
      'Retrieves a list of all active sessions (both connected and disconnected) or terminated sessions from the past 30 days.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeSessionsResponseSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'InvalidFilterKey',
        content: { 'application/json': { schema: resolver(InvalidFilterKeySchema) } },
      },
      '482': {
        description: 'InvalidNextToken',
        content: { 'application/json': { schema: resolver(InvalidNextTokenSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AmazonSSM.DescribeSessions'",
    }),
  ),
  validator('json', DescribeSessionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
