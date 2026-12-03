import { Hono } from 'hono'
import { postXAmzTargetMediaStore20170901ListTagsForResourceHandler } from '../routes'

export const xAmzTargetMediaStore20170901ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.ListTagsForResource',
  postXAmzTargetMediaStore20170901ListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
