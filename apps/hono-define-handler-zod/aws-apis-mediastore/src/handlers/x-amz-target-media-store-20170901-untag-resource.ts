import { Hono } from 'hono'
import { postXAmzTargetMediaStore20170901UntagResourceHandler } from '../routes'

export const xAmzTargetMediaStore20170901UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.UntagResource',
  postXAmzTargetMediaStore20170901UntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
