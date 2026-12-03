import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DeleteFileShareHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DeleteFileShareHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DeleteFileShare',
  postXAmzTargetStorageGateway20130630DeleteFileShareHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
