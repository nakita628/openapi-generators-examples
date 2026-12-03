import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630RetrieveTapeRecoveryPointHandler } from '../routes'

export const xAmzTargetStorageGateway20130630RetrieveTapeRecoveryPointHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.RetrieveTapeRecoveryPoint',
  postXAmzTargetStorageGateway20130630RetrieveTapeRecoveryPointHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
