import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalErrorExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeSubscriptionResponseSchema,
  DescribeSubscriptionRequestSchema,
} from '../components'

export const xAmzTargetAwsShield20160616DescribeSubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DescribeSubscription',
  describeRoute({
    operationId: 'DescribeSubscription',
    description: 'Provides details about the Shield Advanced subscription for an account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeSubscriptionResponseSchema) } },
      },
      '480': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSShield_20160616.DescribeSubscription'),
    }),
  ),
  validator('json', DescribeSubscriptionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
