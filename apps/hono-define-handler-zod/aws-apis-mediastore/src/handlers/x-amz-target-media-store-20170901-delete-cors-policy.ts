import { Hono } from 'hono'
import { postXAmzTargetMediaStore20170901DeleteCorsPolicyHandler } from '../routes'

export const xAmzTargetMediaStore20170901DeleteCorsPolicyHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy',
  postXAmzTargetMediaStore20170901DeleteCorsPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
