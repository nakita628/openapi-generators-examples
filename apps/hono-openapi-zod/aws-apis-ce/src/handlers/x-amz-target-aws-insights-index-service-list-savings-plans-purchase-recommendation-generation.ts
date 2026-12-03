import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal(
          'AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration',
        ),
      }),
    ),
    validator('json', ListSavingsPlansPurchaseRecommendationGenerationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
