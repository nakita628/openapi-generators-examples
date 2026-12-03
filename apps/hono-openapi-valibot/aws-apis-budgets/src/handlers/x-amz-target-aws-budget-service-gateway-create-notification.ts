import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  InternalErrorExceptionSchema,
  CreationLimitExceededExceptionSchema,
  DuplicateRecordExceptionSchema,
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  NotFoundExceptionSchema,
  CreateNotificationResponseSchema,
  CreateNotificationRequestSchema,
} from '../components'

export const xAmzTargetAwsBudgetServiceGatewayCreateNotificationHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification',
  describeRoute({
    operationId: 'CreateNotification',
    description:
      'Creates a notification. You must create the budget before you create the associated notification.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateNotificationResponseSchema) } },
      },
      '480': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '483': {
        description: 'CreationLimitExceededException',
        content: { 'application/json': { schema: resolver(CreationLimitExceededExceptionSchema) } },
      },
      '484': {
        description: 'DuplicateRecordException',
        content: { 'application/json': { schema: resolver(DuplicateRecordExceptionSchema) } },
      },
      '485': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '486': {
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
      'x-amz-target': v.literal('AWSBudgetServiceGateway.CreateNotification'),
    }),
  ),
  validator('json', CreateNotificationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
