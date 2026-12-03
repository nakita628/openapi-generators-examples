import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidOperationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalErrorExceptionSchema,
  DeleteNotificationChannelRequestSchema,
} from '../components'

export const xAmzTargetAwsfms20180101DeleteNotificationChannelHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel',
  describeRoute({
    operationId: 'DeleteNotificationChannel',
    description:
      'Deletes an Firewall Manager association with the IAM role and the Amazon Simple Notification Service (SNS) topic that is used to record Firewall Manager SNS logs.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidOperationException',
        content: { 'application/json': { schema: resolver(InvalidOperationExceptionSchema) } },
      },
      '482': {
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
      'x-amz-target': v.literal('AWSFMS_20180101.DeleteNotificationChannel'),
    }),
  ),
  validator('json', DeleteNotificationChannelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
