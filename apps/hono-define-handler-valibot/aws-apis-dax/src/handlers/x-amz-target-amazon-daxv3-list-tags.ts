import { Hono } from 'hono'
import { postXAmzTargetAmazonDAXV3ListTagsHandler } from '../routes'

export const xAmzTargetAmazonDaxv3ListTagsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.ListTags',
  postXAmzTargetAmazonDAXV3ListTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
