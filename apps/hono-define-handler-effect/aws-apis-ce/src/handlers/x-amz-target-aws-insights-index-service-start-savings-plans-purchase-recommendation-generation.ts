import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGenerationHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGenerationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration',
    postXAmzTargetAWSInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGenerationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
