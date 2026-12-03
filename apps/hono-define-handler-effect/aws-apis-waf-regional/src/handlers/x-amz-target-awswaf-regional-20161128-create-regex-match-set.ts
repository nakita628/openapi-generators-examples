import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128CreateRegexMatchSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128CreateRegexMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.CreateRegexMatchSet',
  postXAmzTargetAWSWAFRegional20161128CreateRegexMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
