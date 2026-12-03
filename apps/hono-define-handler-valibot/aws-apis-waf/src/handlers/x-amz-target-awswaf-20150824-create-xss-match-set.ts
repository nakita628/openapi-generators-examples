import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824CreateXssMatchSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824CreateXssMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.CreateXssMatchSet',
  postXAmzTargetAWSWAF20150824CreateXssMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
