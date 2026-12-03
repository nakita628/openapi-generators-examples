import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824UpdateByteMatchSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824UpdateByteMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.UpdateByteMatchSet',
  postXAmzTargetAWSWAF20150824UpdateByteMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
