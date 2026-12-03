import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DisassociateFileSystemHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DisassociateFileSystemHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DisassociateFileSystem',
  postXAmzTargetStorageGateway20130630DisassociateFileSystemHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
