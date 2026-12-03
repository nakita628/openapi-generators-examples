import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DisableGatewayHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DisableGatewayHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DisableGateway',
  postXAmzTargetStorageGateway20130630DisableGatewayHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
