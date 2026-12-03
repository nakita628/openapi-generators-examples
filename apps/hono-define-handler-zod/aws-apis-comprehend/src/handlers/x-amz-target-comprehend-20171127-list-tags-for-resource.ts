import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127ListTagsForResourceHandler } from '../routes'

export const xAmzTargetComprehend20171127ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ListTagsForResource',
  postXAmzTargetComprehend20171127ListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
