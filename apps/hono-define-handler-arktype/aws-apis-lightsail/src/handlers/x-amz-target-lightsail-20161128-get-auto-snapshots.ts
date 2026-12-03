import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetAutoSnapshotsHandler } from '../routes'

export const xAmzTargetLightsail20161128GetAutoSnapshotsHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetAutoSnapshots',
  postXAmzTargetLightsail20161128GetAutoSnapshotsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
