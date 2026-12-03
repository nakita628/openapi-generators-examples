import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128CreateRelationalDatabaseFromSnapshotHandler } from '../routes'

export const xAmzTargetLightsail20161128CreateRelationalDatabaseFromSnapshotHandler =
  new Hono().post(
    '/#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseFromSnapshot',
    postXAmzTargetLightsail20161128CreateRelationalDatabaseFromSnapshotHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
