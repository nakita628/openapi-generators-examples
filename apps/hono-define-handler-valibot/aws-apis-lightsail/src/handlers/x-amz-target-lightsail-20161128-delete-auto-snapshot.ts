import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128DeleteAutoSnapshotHandler } from '../routes'

export const xAmzTargetLightsail20161128DeleteAutoSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.DeleteAutoSnapshot',
  postXAmzTargetLightsail20161128DeleteAutoSnapshotHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
