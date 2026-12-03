import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128DeleteRegexMatchSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128DeleteRegexMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.DeleteRegexMatchSet',
  postXAmzTargetAWSWAFRegional20161128DeleteRegexMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
