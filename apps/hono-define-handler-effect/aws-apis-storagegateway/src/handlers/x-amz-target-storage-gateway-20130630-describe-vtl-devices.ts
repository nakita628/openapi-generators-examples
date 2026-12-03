import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DescribeVTLDevicesHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DescribeVtlDevicesHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeVTLDevices',
  postXAmzTargetStorageGateway20130630DescribeVTLDevicesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
