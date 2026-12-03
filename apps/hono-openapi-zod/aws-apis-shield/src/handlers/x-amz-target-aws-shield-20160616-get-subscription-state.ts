import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalErrorExceptionSchema,
  GetSubscriptionStateResponseSchema,
  GetSubscriptionStateRequestSchema,
} from '../components'

export const xAmzTargetAwsShield20160616GetSubscriptionStateHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.GetSubscriptionState',
  describeRoute({
    operationId: 'GetSubscriptionState',
    description:
      'Returns the <code>SubscriptionState</code>, either <code>Active</code> or <code>Inactive</code>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetSubscriptionStateResponseSchema) } },
      },
      '480': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSShield_20160616.GetSubscriptionState'),
    }),
  ),
  validator('json', GetSubscriptionStateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
