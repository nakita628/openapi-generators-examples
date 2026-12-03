import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128UpdateXssMatchSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128UpdateXssMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.UpdateXssMatchSet',
  postXAmzTargetAWSWAFRegional20161128UpdateXssMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
