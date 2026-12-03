import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630RefreshCacheHandler } from '../routes'

export const xAmzTargetStorageGateway20130630RefreshCacheHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.RefreshCache',
  postXAmzTargetStorageGateway20130630RefreshCacheHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
