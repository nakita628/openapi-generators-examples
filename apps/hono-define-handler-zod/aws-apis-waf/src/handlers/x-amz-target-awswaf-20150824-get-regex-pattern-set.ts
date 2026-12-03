import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824GetRegexPatternSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824GetRegexPatternSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.GetRegexPatternSet',
  postXAmzTargetAWSWAF20150824GetRegexPatternSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
