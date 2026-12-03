import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetDiskSnapshotHandler } from '../routes'

export const xAmzTargetLightsail20161128GetDiskSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetDiskSnapshot',
  postXAmzTargetLightsail20161128GetDiskSnapshotHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
