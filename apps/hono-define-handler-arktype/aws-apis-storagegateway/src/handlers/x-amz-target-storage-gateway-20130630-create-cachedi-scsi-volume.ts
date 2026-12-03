import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630CreateCachediSCSIVolumeHandler } from '../routes'

export const xAmzTargetStorageGateway20130630CreateCachediScsiVolumeHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.CreateCachediSCSIVolume',
  postXAmzTargetStorageGateway20130630CreateCachediSCSIVolumeHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
