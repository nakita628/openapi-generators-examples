import { Hono } from 'hono'
import { postXAmzTargetMediaStore20170901PutLifecyclePolicyHandler } from '../routes'

export const xAmzTargetMediaStore20170901PutLifecyclePolicyHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy',
  postXAmzTargetMediaStore20170901PutLifecyclePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
