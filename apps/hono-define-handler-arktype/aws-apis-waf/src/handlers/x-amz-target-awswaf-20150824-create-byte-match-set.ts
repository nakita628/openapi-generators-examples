import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824CreateByteMatchSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824CreateByteMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.CreateByteMatchSet',
  postXAmzTargetAWSWAF20150824CreateByteMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
