import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824UntagResourceHandler } from '../routes'

export const xAmzTargetAwswaf20150824UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.UntagResource',
  postXAmzTargetAWSWAF20150824UntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
