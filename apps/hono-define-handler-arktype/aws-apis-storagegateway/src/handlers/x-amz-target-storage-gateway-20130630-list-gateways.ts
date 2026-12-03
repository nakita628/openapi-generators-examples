import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630ListGatewaysHandler } from '../routes'

export const xAmzTargetStorageGateway20130630ListGatewaysHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.ListGateways',
  postXAmzTargetStorageGateway20130630ListGatewaysHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
