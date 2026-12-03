import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DescribeWorkingStorageHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DescribeWorkingStorageHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeWorkingStorage',
  postXAmzTargetStorageGateway20130630DescribeWorkingStorageHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
