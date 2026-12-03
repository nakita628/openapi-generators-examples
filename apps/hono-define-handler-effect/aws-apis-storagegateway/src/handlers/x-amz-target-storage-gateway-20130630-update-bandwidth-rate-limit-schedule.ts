import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630UpdateBandwidthRateLimitScheduleHandler } from '../routes'

export const xAmzTargetStorageGateway20130630UpdateBandwidthRateLimitScheduleHandler =
  new Hono().post(
    '/#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimitSchedule',
    postXAmzTargetStorageGateway20130630UpdateBandwidthRateLimitScheduleHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
