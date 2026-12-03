import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceUpdateLocationObjectStorageHandler } from '../routes'

export const xAmzTargetFmrsServiceUpdateLocationObjectStorageHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.UpdateLocationObjectStorage',
  postXAmzTargetFmrsServiceUpdateLocationObjectStorageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
