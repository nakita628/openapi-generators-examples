import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetRelationalDatabaseSnapshotHandler } from '../routes'

export const xAmzTargetLightsail20161128GetRelationalDatabaseSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshot',
  postXAmzTargetLightsail20161128GetRelationalDatabaseSnapshotHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
