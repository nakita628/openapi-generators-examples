import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128GetRegexMatchSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128GetRegexMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.GetRegexMatchSet',
  postXAmzTargetAWSWAFRegional20161128GetRegexMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
