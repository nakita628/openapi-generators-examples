import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  ConcurrentUpdateExceptionSchema,
  InternalServiceExceptionSchema,
  ObjectNotFoundExceptionSchema,
  UpdateScalingPlanResponseSchema,
  UpdateScalingPlanRequestSchema,
} from '../components'

export const xAmzTargetAnyScaleScalingPlannerFrontendServiceUpdateScalingPlanHandler =
  new Hono().post(
    '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan',
    describeRoute({
      operationId: 'UpdateScalingPlan',
      description:
        '<p>Updates the specified scaling plan.</p> <p>You cannot update a scaling plan if it is in the process of being created, updated, or deleted.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateScalingPlanResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ConcurrentUpdateException',
          content: { 'application/json': { schema: resolver(ConcurrentUpdateExceptionSchema) } },
        },
        '482': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '483': {
          description: 'ObjectNotFoundException',
          content: { 'application/json': { schema: resolver(ObjectNotFoundExceptionSchema) } },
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
        'x-amz-target': "'AnyScaleScalingPlannerFrontendService.UpdateScalingPlan'",
      }),
    ),
    validator('json', UpdateScalingPlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
