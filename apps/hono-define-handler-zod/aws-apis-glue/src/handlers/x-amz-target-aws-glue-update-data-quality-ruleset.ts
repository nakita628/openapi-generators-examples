import { Hono } from 'hono'
import { postXAmzTargetAWSGlueUpdateDataQualityRulesetHandler } from '../routes'

export const xAmzTargetAwsGlueUpdateDataQualityRulesetHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset',
  postXAmzTargetAWSGlueUpdateDataQualityRulesetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
