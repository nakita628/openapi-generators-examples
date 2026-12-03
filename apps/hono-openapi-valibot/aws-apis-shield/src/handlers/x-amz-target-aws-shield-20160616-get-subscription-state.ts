import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSShield_20160616.GetSubscriptionState'),
    }),
  ),
  validator('json', GetSubscriptionStateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
