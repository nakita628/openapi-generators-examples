import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceListSavingsPlansPurchaseRecommendationGenerationHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceListSavingsPlansPurchaseRecommendationGenerationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration',
    postXAmzTargetAWSInsightsIndexServiceListSavingsPlansPurchaseRecommendationGenerationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
