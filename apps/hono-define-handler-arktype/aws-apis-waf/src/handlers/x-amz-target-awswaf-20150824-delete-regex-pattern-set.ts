import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824DeleteRegexPatternSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824DeleteRegexPatternSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.DeleteRegexPatternSet',
  postXAmzTargetAWSWAF20150824DeleteRegexPatternSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
