import { Hono } from 'hono'
import { postXAmzTargetAmazonML20141212DeleteTagsHandler } from '../routes'

export const xAmzTargetAmazonMl20141212DeleteTagsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.DeleteTags',
  postXAmzTargetAmazonML20141212DeleteTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
