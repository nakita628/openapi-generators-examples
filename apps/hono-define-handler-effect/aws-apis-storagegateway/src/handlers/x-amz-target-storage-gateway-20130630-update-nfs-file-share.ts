import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630UpdateNFSFileShareHandler } from '../routes'

export const xAmzTargetStorageGateway20130630UpdateNfsFileShareHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.UpdateNFSFileShare',
  postXAmzTargetStorageGateway20130630UpdateNFSFileShareHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
