import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630ResetCacheHandler } from '../routes'

export const xAmzTargetStorageGateway20130630ResetCacheHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.ResetCache',
  postXAmzTargetStorageGateway20130630ResetCacheHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
