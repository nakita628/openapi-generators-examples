import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630AssociateFileSystemHandler } from '../routes'

export const xAmzTargetStorageGateway20130630AssociateFileSystemHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.AssociateFileSystem',
  postXAmzTargetStorageGateway20130630AssociateFileSystemHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
