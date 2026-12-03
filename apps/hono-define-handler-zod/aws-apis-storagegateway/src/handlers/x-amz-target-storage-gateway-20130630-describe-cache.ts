import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DescribeCacheHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DescribeCacheHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeCache',
  postXAmzTargetStorageGateway20130630DescribeCacheHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
