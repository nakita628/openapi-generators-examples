import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  InternalErrorExceptionSchema,
  DuplicateRecordExceptionSchema,
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  NotFoundExceptionSchema,
  UpdateNotificationResponseSchema,
  UpdateNotificationRequestSchema,
} from '../components'

export const xAmzTargetAwsBudgetServiceGatewayUpdateNotificationHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification',
  describeRoute({
    operationId: 'UpdateNotification',
    description: 'Updates a notification.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateNotificationResponseSchema) } },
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
        description: 'DuplicateRecordException',
        content: { 'application/json': { schema: resolver(DuplicateRecordExceptionSchema) } },
      },
      '484': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '485': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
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
      'x-amz-target': "'AWSBudgetServiceGateway.UpdateNotification'",
    }),
  ),
  validator('json', UpdateNotificationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
