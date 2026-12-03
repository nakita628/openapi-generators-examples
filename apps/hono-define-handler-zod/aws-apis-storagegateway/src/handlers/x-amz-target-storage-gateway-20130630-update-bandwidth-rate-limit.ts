import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630UpdateBandwidthRateLimitHandler } from '../routes'

export const xAmzTargetStorageGateway20130630UpdateBandwidthRateLimitHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimit',
  postXAmzTargetStorageGateway20130630UpdateBandwidthRateLimitHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
