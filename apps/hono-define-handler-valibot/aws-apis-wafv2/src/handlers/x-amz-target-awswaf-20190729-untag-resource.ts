import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729UntagResourceHandler } from '../routes'

export const xAmzTargetAwswaf20190729UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.UntagResource',
  postXAmzTargetAWSWAF20190729UntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
