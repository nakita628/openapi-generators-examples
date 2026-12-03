import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DetachVolumeHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DetachVolumeHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DetachVolume',
  postXAmzTargetStorageGateway20130630DetachVolumeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
