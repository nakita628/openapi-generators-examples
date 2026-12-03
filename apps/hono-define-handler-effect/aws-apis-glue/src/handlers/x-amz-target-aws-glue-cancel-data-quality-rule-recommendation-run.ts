import { Hono } from 'hono'
import { postXAmzTargetAWSGlueCancelDataQualityRuleRecommendationRunHandler } from '../routes'

export const xAmzTargetAwsGlueCancelDataQualityRuleRecommendationRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun',
  postXAmzTargetAWSGlueCancelDataQualityRuleRecommendationRunHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
