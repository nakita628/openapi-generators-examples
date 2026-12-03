import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630ActivateGatewayHandler } from '../routes'

export const xAmzTargetStorageGateway20130630ActivateGatewayHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.ActivateGateway',
  postXAmzTargetStorageGateway20130630ActivateGatewayHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
