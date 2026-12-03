import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreateScalingPlanResponseSchema,
  CreateScalingPlanRequestSchema,
  ValidationExceptionSchema,
  LimitExceededExceptionSchema,
  ConcurrentUpdateExceptionSchema,
  InternalServiceExceptionSchema,
} from '../components'

export const xAmzTargetAnyScaleScalingPlannerFrontendServiceCreateScalingPlanHandler =
  new Hono().post(
    '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan',
    describeRoute({
      operationId: 'CreateScalingPlan',
      description: 'Creates a scaling plan. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateScalingPlanResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '482': {
          description: 'ConcurrentUpdateException',
          content: { 'application/json': { schema: resolver(ConcurrentUpdateExceptionSchema) } },
        },
        '483': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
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
        'x-amz-target': v.literal('AnyScaleScalingPlannerFrontendService.CreateScalingPlan'),
      }),
    ),
    validator('json', CreateScalingPlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
