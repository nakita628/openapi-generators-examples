import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128UpdateRegexMatchSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128UpdateRegexMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.UpdateRegexMatchSet',
  postXAmzTargetAWSWAFRegional20161128UpdateRegexMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
