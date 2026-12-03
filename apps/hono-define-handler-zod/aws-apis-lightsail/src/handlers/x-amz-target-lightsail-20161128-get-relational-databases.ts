import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetRelationalDatabasesHandler } from '../routes'

export const xAmzTargetLightsail20161128GetRelationalDatabasesHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabases',
  postXAmzTargetLightsail20161128GetRelationalDatabasesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
