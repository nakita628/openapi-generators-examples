import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSShield_20160616.GetSubscriptionState'",
    }),
  ),
  validator('json', GetSubscriptionStateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
