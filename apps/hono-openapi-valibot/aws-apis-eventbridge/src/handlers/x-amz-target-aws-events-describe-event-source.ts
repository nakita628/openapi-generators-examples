import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSEvents.DescribeEventSource'),
    }),
  ),
  validator('json', DescribeEventSourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
