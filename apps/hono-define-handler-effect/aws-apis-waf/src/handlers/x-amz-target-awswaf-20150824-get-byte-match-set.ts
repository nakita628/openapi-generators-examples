import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824GetByteMatchSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824GetByteMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.GetByteMatchSet',
  postXAmzTargetAWSWAF20150824GetByteMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
