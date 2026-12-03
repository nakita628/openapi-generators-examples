import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128CreateRelationalDatabaseSnapshotHandler } from '../routes'

export const xAmzTargetLightsail20161128CreateRelationalDatabaseSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseSnapshot',
  postXAmzTargetLightsail20161128CreateRelationalDatabaseSnapshotHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
