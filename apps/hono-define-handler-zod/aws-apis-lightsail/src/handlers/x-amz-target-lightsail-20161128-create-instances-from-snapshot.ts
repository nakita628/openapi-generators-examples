import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128CreateInstancesFromSnapshotHandler } from '../routes'

export const xAmzTargetLightsail20161128CreateInstancesFromSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.CreateInstancesFromSnapshot',
  postXAmzTargetLightsail20161128CreateInstancesFromSnapshotHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
