import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  InternalExceptionSchema,
  OperationDisabledExceptionSchema,
  DescribeEventSourceResponseSchema,
  DescribeEventSourceRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsDescribeEventSourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DescribeEventSource',
  describeRoute({
    operationId: 'DescribeEventSource',
    description:
      'This operation lists details about a partner event source that is shared with your account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeEventSourceResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
      },
      '482': {
        description: 'OperationDisabledException',
        content: { 'application/json': { schema: resolver(OperationDisabledExceptionSchema) } },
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
      'x-amz-target': "'AWSEvents.DescribeEventSource'",
    }),
  ),
  validator('json', DescribeEventSourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
