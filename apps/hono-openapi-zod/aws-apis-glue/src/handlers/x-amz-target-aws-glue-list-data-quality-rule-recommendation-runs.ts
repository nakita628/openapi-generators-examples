import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  ListDataQualityRuleRecommendationRunsResponseSchema,
  ListDataQualityRuleRecommendationRunsRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueListDataQualityRuleRecommendationRunsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns',
  describeRoute({
    operationId: 'ListDataQualityRuleRecommendationRuns',
    description: 'Lists the recommendation runs meeting the filter criteria.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(ListDataQualityRuleRecommendationRunsResponseSchema),
          },
        },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('AWSGlue.ListDataQualityRuleRecommendationRuns'),
    }),
  ),
  validator('json', ListDataQualityRuleRecommendationRunsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
