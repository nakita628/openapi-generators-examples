import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DescribeNFSFileSharesHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DescribeNfsFileSharesHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeNFSFileShares',
  postXAmzTargetStorageGateway20130630DescribeNFSFileSharesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
