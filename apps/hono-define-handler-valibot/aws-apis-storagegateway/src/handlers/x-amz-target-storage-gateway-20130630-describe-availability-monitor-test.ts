import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DescribeAvailabilityMonitorTestHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DescribeAvailabilityMonitorTestHandler =
  new Hono().post(
    '/#X-Amz-Target=StorageGateway_20130630.DescribeAvailabilityMonitorTest',
    postXAmzTargetStorageGateway20130630DescribeAvailabilityMonitorTestHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
