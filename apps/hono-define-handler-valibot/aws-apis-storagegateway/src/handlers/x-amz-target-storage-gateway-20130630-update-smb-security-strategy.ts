import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630UpdateSMBSecurityStrategyHandler } from '../routes'

export const xAmzTargetStorageGateway20130630UpdateSmbSecurityStrategyHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.UpdateSMBSecurityStrategy',
  postXAmzTargetStorageGateway20130630UpdateSMBSecurityStrategyHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
