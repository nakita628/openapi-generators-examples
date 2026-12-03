import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DescribeCachediSCSIVolumesHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DescribeCachediScsiVolumesHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeCachediSCSIVolumes',
  postXAmzTargetStorageGateway20130630DescribeCachediSCSIVolumesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
