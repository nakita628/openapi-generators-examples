import { Hono } from 'hono'
import { postXAmzTargetAmazonML20141212AddTagsHandler } from '../routes'

export const xAmzTargetAmazonMl20141212AddTagsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.AddTags',
  postXAmzTargetAmazonML20141212AddTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
