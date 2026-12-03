import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630UpdateFileSystemAssociationHandler } from '../routes'

export const xAmzTargetStorageGateway20130630UpdateFileSystemAssociationHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.UpdateFileSystemAssociation',
  postXAmzTargetStorageGateway20130630UpdateFileSystemAssociationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
