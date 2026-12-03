import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824UpdateRegexMatchSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824UpdateRegexMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.UpdateRegexMatchSet',
  postXAmzTargetAWSWAF20150824UpdateRegexMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
