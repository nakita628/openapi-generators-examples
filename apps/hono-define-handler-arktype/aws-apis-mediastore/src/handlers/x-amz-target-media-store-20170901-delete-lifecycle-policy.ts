import { Hono } from 'hono'
import { postXAmzTargetMediaStore20170901DeleteLifecyclePolicyHandler } from '../routes'

export const xAmzTargetMediaStore20170901DeleteLifecyclePolicyHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy',
  postXAmzTargetMediaStore20170901DeleteLifecyclePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
