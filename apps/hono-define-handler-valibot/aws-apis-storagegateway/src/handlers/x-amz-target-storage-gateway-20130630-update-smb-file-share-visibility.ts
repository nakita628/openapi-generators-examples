import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630UpdateSMBFileShareVisibilityHandler } from '../routes'

export const xAmzTargetStorageGateway20130630UpdateSmbFileShareVisibilityHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShareVisibility',
  postXAmzTargetStorageGateway20130630UpdateSMBFileShareVisibilityHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
