import { Hono } from 'hono'
import { postXAmzTargetAWSGlueStartDataQualityRulesetEvaluationRunHandler } from '../routes'

export const xAmzTargetAwsGlueStartDataQualityRulesetEvaluationRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun',
  postXAmzTargetAWSGlueStartDataQualityRulesetEvaluationRunHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
