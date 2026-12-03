import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetDataQualityRulesetHandler } from '../routes'

export const xAmzTargetAwsGlueGetDataQualityRulesetHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetDataQualityRuleset',
  postXAmzTargetAWSGlueGetDataQualityRulesetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
