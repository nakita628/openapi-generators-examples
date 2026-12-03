import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824UpdateRegexPatternSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824UpdateRegexPatternSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.UpdateRegexPatternSet',
  postXAmzTargetAWSWAF20150824UpdateRegexPatternSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
