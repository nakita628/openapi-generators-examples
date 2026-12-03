import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DescribeUploadBufferHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DescribeUploadBufferHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeUploadBuffer',
  postXAmzTargetStorageGateway20130630DescribeUploadBufferHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
