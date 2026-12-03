import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DeleteGatewayHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DeleteGatewayHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DeleteGateway',
  postXAmzTargetStorageGateway20130630DeleteGatewayHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
