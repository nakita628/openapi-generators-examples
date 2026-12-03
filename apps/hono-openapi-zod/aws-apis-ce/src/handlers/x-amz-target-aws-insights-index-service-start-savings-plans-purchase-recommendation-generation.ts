import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  LimitExceededExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  StartSavingsPlansPurchaseRecommendationGenerationResponseSchema,
  StartSavingsPlansPurchaseRecommendationGenerationRequestSchema,
  GenerationExistsExceptionSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGenerationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration',
    describeRoute({
      operationId: 'StartSavingsPlansPurchaseRecommendationGeneration',
      description:
        '<p>Requests a Savings Plans recommendation generation. This enables you to calculate a fresh set of Savings Plans recommendations that takes your latest usage data and current Savings Plans inventory into account. You can refresh Savings Plans recommendations up to three times daily for a consolidated billing family.</p> <note> <p> <code>StartSavingsPlansPurchaseRecommendationGeneration</code> has no request syntax because no input parameters are needed to support this operation.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(StartSavingsPlansPurchaseRecommendationGenerationResponseSchema),
            },
          },
        },
        '480': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '481': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '482': {
          description: 'GenerationExistsException',
          content: { 'application/json': { schema: resolver(GenerationExistsExceptionSchema) } },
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
          'AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration',
        ),
      }),
    ),
    validator('json', StartSavingsPlansPurchaseRecommendationGenerationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
