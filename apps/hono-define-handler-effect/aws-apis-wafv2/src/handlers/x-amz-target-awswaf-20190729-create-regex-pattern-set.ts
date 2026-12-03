import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729CreateRegexPatternSetHandler } from '../routes'

export const xAmzTargetAwswaf20190729CreateRegexPatternSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet',
  postXAmzTargetAWSWAF20190729CreateRegexPatternSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
