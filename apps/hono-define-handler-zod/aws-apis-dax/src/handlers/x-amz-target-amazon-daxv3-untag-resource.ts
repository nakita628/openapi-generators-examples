import { Hono } from 'hono'
import { postXAmzTargetAmazonDAXV3UntagResourceHandler } from '../routes'

export const xAmzTargetAmazonDaxv3UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.UntagResource',
  postXAmzTargetAmazonDAXV3UntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
