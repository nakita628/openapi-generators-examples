import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DescribeSMBFileSharesHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DescribeSmbFileSharesHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeSMBFileShares',
  postXAmzTargetStorageGateway20130630DescribeSMBFileSharesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
