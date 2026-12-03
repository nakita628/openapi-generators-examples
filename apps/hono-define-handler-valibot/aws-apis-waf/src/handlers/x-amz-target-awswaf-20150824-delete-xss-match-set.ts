import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824DeleteXssMatchSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824DeleteXssMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.DeleteXssMatchSet',
  postXAmzTargetAWSWAF20150824DeleteXssMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
