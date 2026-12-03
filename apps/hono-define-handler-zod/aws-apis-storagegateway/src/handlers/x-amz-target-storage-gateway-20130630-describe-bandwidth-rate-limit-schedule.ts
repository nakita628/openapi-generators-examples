import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DescribeBandwidthRateLimitScheduleHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DescribeBandwidthRateLimitScheduleHandler =
  new Hono().post(
    '/#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimitSchedule',
    postXAmzTargetStorageGateway20130630DescribeBandwidthRateLimitScheduleHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
