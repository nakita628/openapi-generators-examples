import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630CreateSMBFileShareHandler } from '../routes'

export const xAmzTargetStorageGateway20130630CreateSmbFileShareHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.CreateSMBFileShare',
  postXAmzTargetStorageGateway20130630CreateSMBFileShareHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
