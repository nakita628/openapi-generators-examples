import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  DescribeComponentConfigurationRecommendationResponseSchema,
  DescribeComponentConfigurationRecommendationRequestSchema,
} from '../components'

export const xAmzTargetEc2WindowsBarleyServiceDescribeComponentConfigurationRecommendationHandler =
  new Hono().post(
    '/#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation',
    describeRoute({
      operationId: 'DescribeComponentConfigurationRecommendation',
      description: 'Describes the recommended monitoring configuration of the component.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeComponentConfigurationRecommendationResponseSchema),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
        'x-amz-target': v.literal(
          'EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation',
        ),
      }),
    ),
    validator('json', DescribeComponentConfigurationRecommendationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
