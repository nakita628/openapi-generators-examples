import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceGetReservationPurchaseRecommendationHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceGetReservationPurchaseRecommendationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSInsightsIndexService.GetReservationPurchaseRecommendation',
    postXAmzTargetAWSInsightsIndexServiceGetReservationPurchaseRecommendationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
