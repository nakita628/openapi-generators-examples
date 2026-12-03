import { Hono } from 'hono'
import { postXAmzTargetMediaStore20170901TagResourceHandler } from '../routes'

export const xAmzTargetMediaStore20170901TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.TagResource',
  postXAmzTargetMediaStore20170901TagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
