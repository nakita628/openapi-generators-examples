import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeTagResourceHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.TagResource',
  postXAmzTargetAmazonPersonalizeTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
