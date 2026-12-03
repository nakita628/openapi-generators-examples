import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartSavingsPlansPurchaseRecommendationGenerationRequestSchema } from '../components'

export const xAmzTargetAwsInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGenerationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration',
    sValidator(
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
          "'AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration'",
      }),
    ),
    sValidator('json', StartSavingsPlansPurchaseRecommendationGenerationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
