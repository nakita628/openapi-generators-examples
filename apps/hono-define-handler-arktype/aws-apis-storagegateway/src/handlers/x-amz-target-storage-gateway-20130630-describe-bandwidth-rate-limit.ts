import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DescribeBandwidthRateLimitHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DescribeBandwidthRateLimitHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimit',
  postXAmzTargetStorageGateway20130630DescribeBandwidthRateLimitHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
