import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DescribeFileSystemAssociationsHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DescribeFileSystemAssociationsHandler =
  new Hono().post(
    '/#X-Amz-Target=StorageGateway_20130630.DescribeFileSystemAssociations',
    postXAmzTargetStorageGateway20130630DescribeFileSystemAssociationsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
