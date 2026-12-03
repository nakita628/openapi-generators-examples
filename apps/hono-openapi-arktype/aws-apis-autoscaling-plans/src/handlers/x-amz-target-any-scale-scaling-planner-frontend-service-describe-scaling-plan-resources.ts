import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  ConcurrentUpdateExceptionSchema,
  InternalServiceExceptionSchema,
  DescribeScalingPlanResourcesResponseSchema,
  DescribeScalingPlanResourcesRequestSchema,
  InvalidNextTokenExceptionSchema,
} from '../components'

export const xAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlanResourcesHandler =
  new Hono().post(
    '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources',
    describeRoute({
      operationId: 'DescribeScalingPlanResources',
      description: 'Describes the scalable resources in the specified scaling plan.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeScalingPlanResourcesResponseSchema) },
          },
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
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources'",
      }),
    ),
    validator('json', DescribeScalingPlanResourcesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
