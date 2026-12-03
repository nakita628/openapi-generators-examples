import { Hono } from 'hono'
import { postXAmzTargetMediaStore20170901GetLifecyclePolicyHandler } from '../routes'

export const xAmzTargetMediaStore20170901GetLifecyclePolicyHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy',
  postXAmzTargetMediaStore20170901GetLifecyclePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
