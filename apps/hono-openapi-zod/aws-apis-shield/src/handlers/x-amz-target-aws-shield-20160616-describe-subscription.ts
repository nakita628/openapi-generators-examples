import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSShield_20160616.DescribeSubscription'),
    }),
  ),
  validator('json', DescribeSubscriptionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
