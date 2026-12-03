import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824GetXssMatchSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824GetXssMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.GetXssMatchSet',
  postXAmzTargetAWSWAF20150824GetXssMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
