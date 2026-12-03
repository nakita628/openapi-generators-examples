import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128DeleteDiskSnapshotHandler } from '../routes'

export const xAmzTargetLightsail20161128DeleteDiskSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.DeleteDiskSnapshot',
  postXAmzTargetLightsail20161128DeleteDiskSnapshotHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
