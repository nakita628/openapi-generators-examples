import { Hono } from 'hono'
import { postXAmzTargetMediaStore20170901DeleteContainerPolicyHandler } from '../routes'

export const xAmzTargetMediaStore20170901DeleteContainerPolicyHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy',
  postXAmzTargetMediaStore20170901DeleteContainerPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
