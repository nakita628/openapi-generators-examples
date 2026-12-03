import { Hono } from 'hono'
import { postXAmzTargetAWSGlueListDataQualityRulesetEvaluationRunsHandler } from '../routes'

export const xAmzTargetAwsGlueListDataQualityRulesetEvaluationRunsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns',
  postXAmzTargetAWSGlueListDataQualityRulesetEvaluationRunsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
