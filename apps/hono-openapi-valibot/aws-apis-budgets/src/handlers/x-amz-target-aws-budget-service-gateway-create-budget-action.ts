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
  CreateBudgetActionResponseSchema,
  CreateBudgetActionRequestSchema,
  NotFoundExceptionSchema,
} from '../components'

export const xAmzTargetAwsBudgetServiceGatewayCreateBudgetActionHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction',
  describeRoute({
    operationId: 'CreateBudgetAction',
    description: ' Creates a budget action. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateBudgetActionResponseSchema) } },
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
        description: 'CreationLimitExceededException',
        content: { 'application/json': { schema: resolver(CreationLimitExceededExceptionSchema) } },
      },
      '483': {
        description: 'DuplicateRecordException',
        content: { 'application/json': { schema: resolver(DuplicateRecordExceptionSchema) } },
      },
      '484': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSBudgetServiceGateway.CreateBudgetAction'),
    }),
  ),
  validator('json', CreateBudgetActionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
