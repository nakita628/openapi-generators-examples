import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DescribeSMBSettingsHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DescribeSmbSettingsHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeSMBSettings',
  postXAmzTargetStorageGateway20130630DescribeSMBSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
