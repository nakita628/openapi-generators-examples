import { Hono } from 'hono'
import { postXAmzTargetMediaStore20170901CreateContainerHandler } from '../routes'

export const xAmzTargetMediaStore20170901CreateContainerHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.CreateContainer',
  postXAmzTargetMediaStore20170901CreateContainerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
