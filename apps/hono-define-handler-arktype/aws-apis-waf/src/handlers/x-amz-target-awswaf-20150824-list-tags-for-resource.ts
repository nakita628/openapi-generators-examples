import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824ListTagsForResourceHandler } from '../routes'

export const xAmzTargetAwswaf20150824ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.ListTagsForResource',
  postXAmzTargetAWSWAF20150824ListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
