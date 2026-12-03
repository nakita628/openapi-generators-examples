import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824GetRegexMatchSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824GetRegexMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.GetRegexMatchSet',
  postXAmzTargetAWSWAF20150824GetRegexMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
