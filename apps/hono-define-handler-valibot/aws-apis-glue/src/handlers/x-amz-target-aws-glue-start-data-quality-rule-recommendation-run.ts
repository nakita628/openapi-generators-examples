import { Hono } from 'hono'
import { postXAmzTargetAWSGlueStartDataQualityRuleRecommendationRunHandler } from '../routes'

export const xAmzTargetAwsGlueStartDataQualityRuleRecommendationRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun',
  postXAmzTargetAWSGlueStartDataQualityRuleRecommendationRunHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
