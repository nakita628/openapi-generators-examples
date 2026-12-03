import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  ConcurrentUpdateExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidNextTokenExceptionSchema,
  DescribeScalingPlansResponseSchema,
  DescribeScalingPlansRequestSchema,
} from '../components'

export const xAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlansHandler =
  new Hono().post(
    '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans',
    describeRoute({
      operationId: 'DescribeScalingPlans',
      description: 'Describes one or more of your scaling plans.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeScalingPlansResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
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
        'x-amz-target': v.literal('AnyScaleScalingPlannerFrontendService.DescribeScalingPlans'),
      }),
    ),
    validator('json', DescribeScalingPlansRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
