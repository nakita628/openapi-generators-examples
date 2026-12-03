import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630ListFileSystemAssociationsHandler } from '../routes'

export const xAmzTargetStorageGateway20130630ListFileSystemAssociationsHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.ListFileSystemAssociations',
  postXAmzTargetStorageGateway20130630ListFileSystemAssociationsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
