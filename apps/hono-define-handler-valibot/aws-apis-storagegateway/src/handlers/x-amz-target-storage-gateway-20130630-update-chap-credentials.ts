import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630UpdateChapCredentialsHandler } from '../routes'

export const xAmzTargetStorageGateway20130630UpdateChapCredentialsHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.UpdateChapCredentials',
  postXAmzTargetStorageGateway20130630UpdateChapCredentialsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
