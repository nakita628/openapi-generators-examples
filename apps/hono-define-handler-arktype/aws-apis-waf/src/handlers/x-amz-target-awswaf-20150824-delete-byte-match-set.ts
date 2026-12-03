import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824DeleteByteMatchSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824DeleteByteMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.DeleteByteMatchSet',
  postXAmzTargetAWSWAF20150824DeleteByteMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
