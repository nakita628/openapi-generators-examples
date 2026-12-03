import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824DeleteRegexMatchSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824DeleteRegexMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.DeleteRegexMatchSet',
  postXAmzTargetAWSWAF20150824DeleteRegexMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
