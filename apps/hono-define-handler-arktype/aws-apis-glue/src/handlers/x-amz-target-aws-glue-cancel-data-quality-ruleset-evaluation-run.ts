import { Hono } from 'hono'
import { postXAmzTargetAWSGlueCancelDataQualityRulesetEvaluationRunHandler } from '../routes'

export const xAmzTargetAwsGlueCancelDataQualityRulesetEvaluationRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun',
  postXAmzTargetAWSGlueCancelDataQualityRulesetEvaluationRunHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
