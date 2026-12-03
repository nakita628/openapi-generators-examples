import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  InternalErrorExceptionSchema,
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  NotFoundExceptionSchema,
  DeleteNotificationResponseSchema,
  DeleteNotificationRequestSchema,
} from '../components'

export const xAmzTargetAwsBudgetServiceGatewayDeleteNotificationHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification',
  describeRoute({
    operationId: 'DeleteNotification',
    description:
      '<p>Deletes a notification.</p> <important> <p>Deleting a notification also deletes the subscribers that are associated with the notification.</p> </important>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteNotificationResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
      },
      '482': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '483': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '484': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSBudgetServiceGateway.DeleteNotification'),
    }),
  ),
  validator('json', DeleteNotificationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
