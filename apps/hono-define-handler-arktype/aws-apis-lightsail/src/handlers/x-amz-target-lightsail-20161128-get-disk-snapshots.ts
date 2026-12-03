import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetDiskSnapshotsHandler } from '../routes'

export const xAmzTargetLightsail20161128GetDiskSnapshotsHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetDiskSnapshots',
  postXAmzTargetLightsail20161128GetDiskSnapshotsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
