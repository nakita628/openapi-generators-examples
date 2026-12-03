import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128CreateDiskFromSnapshotHandler } from '../routes'

export const xAmzTargetLightsail20161128CreateDiskFromSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.CreateDiskFromSnapshot',
  postXAmzTargetLightsail20161128CreateDiskFromSnapshotHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
