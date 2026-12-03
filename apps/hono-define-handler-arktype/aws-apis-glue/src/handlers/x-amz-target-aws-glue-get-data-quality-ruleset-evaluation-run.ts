import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetDataQualityRulesetEvaluationRunHandler } from '../routes'

export const xAmzTargetAwsGlueGetDataQualityRulesetEvaluationRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun',
  postXAmzTargetAWSGlueGetDataQualityRulesetEvaluationRunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
