import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128StopRelationalDatabaseHandler } from '../routes'

export const xAmzTargetLightsail20161128StopRelationalDatabaseHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.StopRelationalDatabase',
  postXAmzTargetLightsail20161128StopRelationalDatabaseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
