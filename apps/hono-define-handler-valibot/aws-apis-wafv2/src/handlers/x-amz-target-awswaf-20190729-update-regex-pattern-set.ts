import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729UpdateRegexPatternSetHandler } from '../routes'

export const xAmzTargetAwswaf20190729UpdateRegexPatternSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.UpdateRegexPatternSet',
  postXAmzTargetAWSWAF20190729UpdateRegexPatternSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
