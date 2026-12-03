import { Hono } from 'hono'
import { postXAmzTargetMediaStore20170901PutCorsPolicyHandler } from '../routes'

export const xAmzTargetMediaStore20170901PutCorsPolicyHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.PutCorsPolicy',
  postXAmzTargetMediaStore20170901PutCorsPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
