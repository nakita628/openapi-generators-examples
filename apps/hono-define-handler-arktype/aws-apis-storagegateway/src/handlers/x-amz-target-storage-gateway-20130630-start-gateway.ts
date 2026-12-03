import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630StartGatewayHandler } from '../routes'

export const xAmzTargetStorageGateway20130630StartGatewayHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.StartGateway',
  postXAmzTargetStorageGateway20130630StartGatewayHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
