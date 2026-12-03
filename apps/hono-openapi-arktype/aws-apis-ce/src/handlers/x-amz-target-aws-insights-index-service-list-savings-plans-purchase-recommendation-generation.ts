import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  LimitExceededExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListSavingsPlansPurchaseRecommendationGenerationResponseSchema,
  ListSavingsPlansPurchaseRecommendationGenerationRequestSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceListSavingsPlansPurchaseRecommendationGenerationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration',
    describeRoute({
      operationId: 'ListSavingsPlansPurchaseRecommendationGeneration',
      description:
        'Retrieves a list of your historical recommendation generations within the past 30 days.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(ListSavingsPlansPurchaseRecommendationGenerationResponseSchema),
            },
          },
        },
        '480': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '481': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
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
        'x-amz-target':
          "'AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration'",
      }),
    ),
    validator('json', ListSavingsPlansPurchaseRecommendationGenerationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
