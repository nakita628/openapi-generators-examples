import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127UntagResourceHandler } from '../routes'

export const xAmzTargetComprehend20171127UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.UntagResource',
  postXAmzTargetComprehend20171127UntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
