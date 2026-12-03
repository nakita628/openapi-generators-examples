import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729ListRegexPatternSetsHandler } from '../routes'

export const xAmzTargetAwswaf20190729ListRegexPatternSetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets',
  postXAmzTargetAWSWAF20190729ListRegexPatternSetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
