import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DeleteChapCredentialsHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DeleteChapCredentialsHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DeleteChapCredentials',
  postXAmzTargetStorageGateway20130630DeleteChapCredentialsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
