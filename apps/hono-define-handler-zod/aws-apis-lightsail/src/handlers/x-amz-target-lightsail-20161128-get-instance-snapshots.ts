import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetInstanceSnapshotsHandler } from '../routes'

export const xAmzTargetLightsail20161128GetInstanceSnapshotsHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshots',
  postXAmzTargetLightsail20161128GetInstanceSnapshotsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
