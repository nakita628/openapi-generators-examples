import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630UpdateSMBFileShareHandler } from '../routes'

export const xAmzTargetStorageGateway20130630UpdateSmbFileShareHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShare',
  postXAmzTargetStorageGateway20130630UpdateSMBFileShareHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
