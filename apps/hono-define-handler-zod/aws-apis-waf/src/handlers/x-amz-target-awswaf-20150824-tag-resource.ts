import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824TagResourceHandler } from '../routes'

export const xAmzTargetAwswaf20150824TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.TagResource',
  postXAmzTargetAWSWAF20150824TagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
