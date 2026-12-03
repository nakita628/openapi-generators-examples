import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalErrorExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DeleteSubscriptionResponseSchema,
  DeleteSubscriptionRequestSchema,
  LockedSubscriptionExceptionSchema,
} from '../components'

export const xAmzTargetAwsShield20160616DeleteSubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DeleteSubscription',
  describeRoute({
    deprecated: true,
    operationId: 'DeleteSubscription',
    description:
      'Removes Shield Advanced from an account. Shield Advanced requires a 1-year subscription commitment. You cannot delete a subscription prior to the completion of that commitment. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteSubscriptionResponseSchema) } },
      },
      '480': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
      },
      '481': {
        description: 'LockedSubscriptionException',
        content: { 'application/json': { schema: resolver(LockedSubscriptionExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': "'AWSShield_20160616.DeleteSubscription'",
    }),
  ),
  validator('json', DeleteSubscriptionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
