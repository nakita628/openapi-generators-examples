import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  InternalErrorExceptionSchema,
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  NotFoundExceptionSchema,
  DeleteBudgetResponseSchema,
  DeleteBudgetRequestSchema,
} from '../components'

export const xAmzTargetAwsBudgetServiceGatewayDeleteBudgetHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget',
  describeRoute({
    operationId: 'DeleteBudget',
    description:
      '<p>Deletes a budget. You can delete your budget at any time.</p> <important> <p>Deleting a budget also deletes the notifications and subscribers that are associated with that budget.</p> </important>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteBudgetResponseSchema) } },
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
      'x-amz-target': v.literal('AWSBudgetServiceGateway.DeleteBudget'),
    }),
  ),
  validator('json', DeleteBudgetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
