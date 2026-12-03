import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  InternalExceptionSchema,
  DescribeConnectionResponseSchema,
  DescribeConnectionRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsDescribeConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DescribeConnection',
  describeRoute({
    operationId: 'DescribeConnection',
    description: 'Retrieves details about a connection.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeConnectionResponseSchema) } },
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSEvents.DescribeConnection'",
    }),
  ),
  validator('json', DescribeConnectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
