import { Hono } from 'hono'
import { postXAmzTargetMediaStore20170901GetCorsPolicyHandler } from '../routes'

export const xAmzTargetMediaStore20170901GetCorsPolicyHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.GetCorsPolicy',
  postXAmzTargetMediaStore20170901GetCorsPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
