import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  ConcurrentUpdateExceptionSchema,
  InternalServiceExceptionSchema,
  DeleteScalingPlanResponseSchema,
  DeleteScalingPlanRequestSchema,
  ObjectNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetAnyScaleScalingPlannerFrontendServiceDeleteScalingPlanHandler =
  new Hono().post(
    '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan',
    describeRoute({
      operationId: 'DeleteScalingPlan',
      description:
        '<p>Deletes the specified scaling plan.</p> <p>Deleting a scaling plan deletes the underlying <a>ScalingInstruction</a> for all of the scalable resources that are covered by the plan.</p> <p>If the plan has launched resources or has scaling activities in progress, you must delete those resources separately.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteScalingPlanResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ObjectNotFoundException',
          content: { 'application/json': { schema: resolver(ObjectNotFoundExceptionSchema) } },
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('AnyScaleScalingPlannerFrontendService.DeleteScalingPlan'),
      }),
    ),
    validator('json', DeleteScalingPlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
