import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128DeleteXssMatchSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128DeleteXssMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.DeleteXssMatchSet',
  postXAmzTargetAWSWAFRegional20161128DeleteXssMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
