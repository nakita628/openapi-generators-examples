import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  OptInRequiredExceptionSchema,
  InternalServerExceptionSchema,
  ServiceUnavailableExceptionSchema,
  AccessDeniedExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ResourceNotFoundExceptionSchema,
  MissingAuthenticationTokenSchema,
  ThrottlingExceptionSchema,
  GetAutoScalingGroupRecommendationsResponseSchema,
  GetAutoScalingGroupRecommendationsRequestSchema,
} from '../components'

export const xAmzTargetComputeOptimizerServiceGetAutoScalingGroupRecommendationsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations',
    describeRoute({
      operationId: 'GetAutoScalingGroupRecommendations',
      description:
        '<p>Returns Auto Scaling group recommendations.</p> <p>Compute Optimizer generates recommendations for Amazon EC2 Auto Scaling groups that meet a specific set of requirements. For more information, see the <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/requirements.html">Supported resources and requirements</a> in the <i>Compute Optimizer User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(GetAutoScalingGroupRecommendationsResponseSchema),
            },
          },
        },
        '480': {
          description: 'OptInRequiredException',
          content: { 'application/json': { schema: resolver(OptInRequiredExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '485': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '486': {
          description: 'MissingAuthenticationToken',
          content: { 'application/json': { schema: resolver(MissingAuthenticationTokenSchema) } },
        },
        '487': {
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
        'x-amz-target': v.literal('ComputeOptimizerService.GetAutoScalingGroupRecommendations'),
      }),
    ),
    validator('json', GetAutoScalingGroupRecommendationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
