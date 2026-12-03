import { Hono } from 'hono'
import { postXAmzTargetAmazonDAXV3TagResourceHandler } from '../routes'

export const xAmzTargetAmazonDaxv3TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.TagResource',
  postXAmzTargetAmazonDAXV3TagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
