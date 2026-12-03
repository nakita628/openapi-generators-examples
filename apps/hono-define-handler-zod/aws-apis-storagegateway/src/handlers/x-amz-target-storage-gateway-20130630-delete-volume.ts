import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DeleteVolumeHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DeleteVolumeHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DeleteVolume',
  postXAmzTargetStorageGateway20130630DeleteVolumeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
