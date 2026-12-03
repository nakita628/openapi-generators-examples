import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630UpdateGatewayInformationHandler } from '../routes'

export const xAmzTargetStorageGateway20130630UpdateGatewayInformationHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.UpdateGatewayInformation',
  postXAmzTargetStorageGateway20130630UpdateGatewayInformationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
