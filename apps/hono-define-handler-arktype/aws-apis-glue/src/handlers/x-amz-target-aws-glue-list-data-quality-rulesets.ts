import { Hono } from 'hono'
import { postXAmzTargetAWSGlueListDataQualityRulesetsHandler } from '../routes'

export const xAmzTargetAwsGlueListDataQualityRulesetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListDataQualityRulesets',
  postXAmzTargetAWSGlueListDataQualityRulesetsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
