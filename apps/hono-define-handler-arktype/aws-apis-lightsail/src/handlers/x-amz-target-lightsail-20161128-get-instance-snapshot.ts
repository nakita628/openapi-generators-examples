import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetInstanceSnapshotHandler } from '../routes'

export const xAmzTargetLightsail20161128GetInstanceSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshot',
  postXAmzTargetLightsail20161128GetInstanceSnapshotHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
