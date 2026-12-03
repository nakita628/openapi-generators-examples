import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729ListTagsForResourceHandler } from '../routes'

export const xAmzTargetAwswaf20190729ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.ListTagsForResource',
  postXAmzTargetAWSWAF20190729ListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
