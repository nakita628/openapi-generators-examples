import { Hono } from 'hono'
import { postXAmzTargetAWSGlueCreateDataQualityRulesetHandler } from '../routes'

export const xAmzTargetAwsGlueCreateDataQualityRulesetHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateDataQualityRuleset',
  postXAmzTargetAWSGlueCreateDataQualityRulesetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
