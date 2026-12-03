import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceCreateLocationObjectStorageHandler } from '../routes'

export const xAmzTargetFmrsServiceCreateLocationObjectStorageHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateLocationObjectStorage',
  postXAmzTargetFmrsServiceCreateLocationObjectStorageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
