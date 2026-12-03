import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729GetRegexPatternSetHandler } from '../routes'

export const xAmzTargetAwswaf20190729GetRegexPatternSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet',
  postXAmzTargetAWSWAF20190729GetRegexPatternSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
