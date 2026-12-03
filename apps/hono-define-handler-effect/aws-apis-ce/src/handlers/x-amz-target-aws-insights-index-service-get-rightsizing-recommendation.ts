import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceGetRightsizingRecommendationHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceGetRightsizingRecommendationHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetRightsizingRecommendation',
  postXAmzTargetAWSInsightsIndexServiceGetRightsizingRecommendationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
