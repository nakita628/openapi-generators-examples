import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630ListVolumeInitiatorsHandler } from '../routes'

export const xAmzTargetStorageGateway20130630ListVolumeInitiatorsHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.ListVolumeInitiators',
  postXAmzTargetStorageGateway20130630ListVolumeInitiatorsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
