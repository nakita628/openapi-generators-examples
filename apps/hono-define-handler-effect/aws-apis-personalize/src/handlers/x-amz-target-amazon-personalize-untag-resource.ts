import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeUntagResourceHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.UntagResource',
  postXAmzTargetAmazonPersonalizeUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
