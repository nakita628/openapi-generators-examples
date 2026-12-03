import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AWSGlue.ListDataQualityRuleRecommendationRuns'",
    }),
  ),
  validator('json', ListDataQualityRuleRecommendationRunsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
