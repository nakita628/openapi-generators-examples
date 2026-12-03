import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729DeleteRegexPatternSetHandler } from '../routes'

export const xAmzTargetAwswaf20190729DeleteRegexPatternSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet',
  postXAmzTargetAWSWAF20190729DeleteRegexPatternSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
