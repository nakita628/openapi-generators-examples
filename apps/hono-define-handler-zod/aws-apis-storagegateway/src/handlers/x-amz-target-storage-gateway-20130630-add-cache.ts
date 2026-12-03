import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630AddCacheHandler } from '../routes'

export const xAmzTargetStorageGateway20130630AddCacheHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.AddCache',
  postXAmzTargetStorageGateway20130630AddCacheHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
