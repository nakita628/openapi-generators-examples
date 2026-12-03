import { Hono } from 'hono'
import { postXAmzTargetMediaStore20170901PutContainerPolicyHandler } from '../routes'

export const xAmzTargetMediaStore20170901PutContainerPolicyHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.PutContainerPolicy',
  postXAmzTargetMediaStore20170901PutContainerPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
