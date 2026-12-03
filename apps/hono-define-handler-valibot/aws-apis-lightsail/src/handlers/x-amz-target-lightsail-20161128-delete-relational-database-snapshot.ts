import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128DeleteRelationalDatabaseSnapshotHandler } from '../routes'

export const xAmzTargetLightsail20161128DeleteRelationalDatabaseSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabaseSnapshot',
  postXAmzTargetLightsail20161128DeleteRelationalDatabaseSnapshotHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
