import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DescribeStorediSCSIVolumesHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DescribeStorediScsiVolumesHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeStorediSCSIVolumes',
  postXAmzTargetStorageGateway20130630DescribeStorediSCSIVolumesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
