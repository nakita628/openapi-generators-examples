import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824CreateRegexPatternSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824CreateRegexPatternSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.CreateRegexPatternSet',
  postXAmzTargetAWSWAF20150824CreateRegexPatternSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
