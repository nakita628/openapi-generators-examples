import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DeleteBandwidthRateLimitHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DeleteBandwidthRateLimitHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DeleteBandwidthRateLimit',
  postXAmzTargetStorageGateway20130630DeleteBandwidthRateLimitHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
