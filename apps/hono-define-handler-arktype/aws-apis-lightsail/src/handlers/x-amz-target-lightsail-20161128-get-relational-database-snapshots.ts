import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetRelationalDatabaseSnapshotsHandler } from '../routes'

export const xAmzTargetLightsail20161128GetRelationalDatabaseSnapshotsHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshots',
  postXAmzTargetLightsail20161128GetRelationalDatabaseSnapshotsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
