import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630CreateStorediSCSIVolumeHandler } from '../routes'

export const xAmzTargetStorageGateway20130630CreateStorediScsiVolumeHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.CreateStorediSCSIVolume',
  postXAmzTargetStorageGateway20130630CreateStorediSCSIVolumeHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
