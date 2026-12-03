import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630UpdateGatewaySoftwareNowHandler } from '../routes'

export const xAmzTargetStorageGateway20130630UpdateGatewaySoftwareNowHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.UpdateGatewaySoftwareNow',
  postXAmzTargetStorageGateway20130630UpdateGatewaySoftwareNowHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
