import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630ShutdownGatewayHandler } from '../routes'

export const xAmzTargetStorageGateway20130630ShutdownGatewayHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.ShutdownGateway',
  postXAmzTargetStorageGateway20130630ShutdownGatewayHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
