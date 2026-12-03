import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729TagResourceHandler } from '../routes'

export const xAmzTargetAwswaf20190729TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.TagResource',
  postXAmzTargetAWSWAF20190729TagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
