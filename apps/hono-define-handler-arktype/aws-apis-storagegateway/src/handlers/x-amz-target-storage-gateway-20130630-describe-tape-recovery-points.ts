import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DescribeTapeRecoveryPointsHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DescribeTapeRecoveryPointsHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeTapeRecoveryPoints',
  postXAmzTargetStorageGateway20130630DescribeTapeRecoveryPointsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
