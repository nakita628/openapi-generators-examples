import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824ListRegexPatternSetsHandler } from '../routes'

export const xAmzTargetAwswaf20150824ListRegexPatternSetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.ListRegexPatternSets',
  postXAmzTargetAWSWAF20150824ListRegexPatternSetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
