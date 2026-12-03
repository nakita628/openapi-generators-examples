import { Hono } from 'hono'
import { postXAmzTargetAWSGlueListDataQualityRuleRecommendationRunsHandler } from '../routes'

export const xAmzTargetAwsGlueListDataQualityRuleRecommendationRunsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns',
  postXAmzTargetAWSGlueListDataQualityRuleRecommendationRunsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
