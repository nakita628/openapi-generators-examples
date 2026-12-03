import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  OptimisticLockExceptionSchema,
  ResourceNotFoundExceptionSchema,
  LockedSubscriptionExceptionSchema,
  UpdateSubscriptionResponseSchema,
  UpdateSubscriptionRequestSchema,
} from '../components'

export const xAmzTargetAwsShield20160616UpdateSubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.UpdateSubscription',
  describeRoute({
    operationId: 'UpdateSubscription',
    description:
      "<p>Updates the details of an existing subscription. Only enter values for parameters you want to change. Empty parameters are not updated.</p> <note> <p>For accounts that are members of an Organizations organization, Shield Advanced subscriptions are billed against the organization's payer account, regardless of whether the payer account itself is subscribed. </p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateSubscriptionResponseSchema) } },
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
      '483': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '484': {
        description: 'OptimisticLockException',
        content: { 'application/json': { schema: resolver(OptimisticLockExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSShield_20160616.UpdateSubscription'),
    }),
  ),
  validator('json', UpdateSubscriptionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
