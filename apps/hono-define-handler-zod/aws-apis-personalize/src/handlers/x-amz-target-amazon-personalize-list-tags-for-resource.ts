import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeListTagsForResourceHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListTagsForResource',
  postXAmzTargetAmazonPersonalizeListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
