import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630ListVolumeRecoveryPointsHandler } from '../routes'

export const xAmzTargetStorageGateway20130630ListVolumeRecoveryPointsHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.ListVolumeRecoveryPoints',
  postXAmzTargetStorageGateway20130630ListVolumeRecoveryPointsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
