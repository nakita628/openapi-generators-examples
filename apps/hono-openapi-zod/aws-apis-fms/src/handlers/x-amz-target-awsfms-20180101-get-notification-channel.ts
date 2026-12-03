import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidOperationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalErrorExceptionSchema,
  GetNotificationChannelResponseSchema,
  GetNotificationChannelRequestSchema,
} from '../components'

export const xAmzTargetAwsfms20180101GetNotificationChannelHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel',
  describeRoute({
    operationId: 'GetNotificationChannel',
    description:
      'Information about the Amazon Simple Notification Service (SNS) topic that is used to record Firewall Manager SNS logs.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetNotificationChannelResponseSchema) } },
      },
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSFMS_20180101.GetNotificationChannel'),
    }),
  ),
  validator('json', GetNotificationChannelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
