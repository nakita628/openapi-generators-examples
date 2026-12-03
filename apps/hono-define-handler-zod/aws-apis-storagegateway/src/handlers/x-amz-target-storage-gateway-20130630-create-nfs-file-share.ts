import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630CreateNFSFileShareHandler } from '../routes'

export const xAmzTargetStorageGateway20130630CreateNfsFileShareHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.CreateNFSFileShare',
  postXAmzTargetStorageGateway20130630CreateNFSFileShareHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
