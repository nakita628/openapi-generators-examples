import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128CreateInstanceSnapshotHandler } from '../routes'

export const xAmzTargetLightsail20161128CreateInstanceSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.CreateInstanceSnapshot',
  postXAmzTargetLightsail20161128CreateInstanceSnapshotHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
