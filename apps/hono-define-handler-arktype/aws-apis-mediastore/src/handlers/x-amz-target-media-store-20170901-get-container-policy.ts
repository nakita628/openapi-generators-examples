import { Hono } from 'hono'
import { postXAmzTargetMediaStore20170901GetContainerPolicyHandler } from '../routes'

export const xAmzTargetMediaStore20170901GetContainerPolicyHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.GetContainerPolicy',
  postXAmzTargetMediaStore20170901GetContainerPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
