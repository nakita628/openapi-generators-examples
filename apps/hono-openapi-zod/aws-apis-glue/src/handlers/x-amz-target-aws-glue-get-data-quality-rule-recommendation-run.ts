import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  GetDataQualityRuleRecommendationRunResponseSchema,
  GetDataQualityRuleRecommendationRunRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueGetDataQualityRuleRecommendationRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun',
  describeRoute({
    operationId: 'GetDataQualityRuleRecommendationRun',
    description: 'Gets the specified recommendation run that was used to generate rules.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(GetDataQualityRuleRecommendationRunResponseSchema),
          },
        },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSGlue.GetDataQualityRuleRecommendationRun'),
    }),
  ),
  validator('json', GetDataQualityRuleRecommendationRunRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
