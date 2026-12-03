import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630CreateSnapshotHandler } from '../routes'

export const xAmzTargetStorageGateway20130630CreateSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.CreateSnapshot',
  postXAmzTargetStorageGateway20130630CreateSnapshotHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
