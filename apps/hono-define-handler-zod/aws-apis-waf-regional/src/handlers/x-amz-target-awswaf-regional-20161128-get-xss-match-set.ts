import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128GetXssMatchSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128GetXssMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.GetXssMatchSet',
  postXAmzTargetAWSWAFRegional20161128GetXssMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
