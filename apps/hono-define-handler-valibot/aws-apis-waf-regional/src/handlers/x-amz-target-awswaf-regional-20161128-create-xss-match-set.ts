import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128CreateXssMatchSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128CreateXssMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.CreateXssMatchSet',
  postXAmzTargetAWSWAFRegional20161128CreateXssMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
