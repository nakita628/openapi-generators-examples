import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824UpdateXssMatchSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824UpdateXssMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.UpdateXssMatchSet',
  postXAmzTargetAWSWAF20150824UpdateXssMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
