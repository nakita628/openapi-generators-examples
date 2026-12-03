import { Hono } from 'hono'
import { postXAmzTargetMediaStore20170901DeleteContainerHandler } from '../routes'

export const xAmzTargetMediaStore20170901DeleteContainerHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.DeleteContainer',
  postXAmzTargetMediaStore20170901DeleteContainerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
