import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630AttachVolumeHandler } from '../routes'

export const xAmzTargetStorageGateway20130630AttachVolumeHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.AttachVolume',
  postXAmzTargetStorageGateway20130630AttachVolumeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
