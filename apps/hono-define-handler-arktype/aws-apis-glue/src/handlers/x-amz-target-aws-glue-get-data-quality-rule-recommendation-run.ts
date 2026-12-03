import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetDataQualityRuleRecommendationRunHandler } from '../routes'

export const xAmzTargetAwsGlueGetDataQualityRuleRecommendationRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun',
  postXAmzTargetAWSGlueGetDataQualityRuleRecommendationRunHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
