import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824CreateRegexMatchSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824CreateRegexMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.CreateRegexMatchSet',
  postXAmzTargetAWSWAF20150824CreateRegexMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
