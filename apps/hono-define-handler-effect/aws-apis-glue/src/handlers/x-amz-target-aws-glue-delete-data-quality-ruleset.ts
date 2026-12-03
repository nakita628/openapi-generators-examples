import { Hono } from 'hono'
import { postXAmzTargetAWSGlueDeleteDataQualityRulesetHandler } from '../routes'

export const xAmzTargetAwsGlueDeleteDataQualityRulesetHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset',
  postXAmzTargetAWSGlueDeleteDataQualityRulesetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
