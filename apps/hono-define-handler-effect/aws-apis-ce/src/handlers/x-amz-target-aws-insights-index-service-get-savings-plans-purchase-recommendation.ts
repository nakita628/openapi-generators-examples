import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansPurchaseRecommendationHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceGetSavingsPlansPurchaseRecommendationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation',
    postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansPurchaseRecommendationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
