import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetRelationalDatabaseHandler } from '../routes'

export const xAmzTargetLightsail20161128GetRelationalDatabaseHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabase',
  postXAmzTargetLightsail20161128GetRelationalDatabaseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
