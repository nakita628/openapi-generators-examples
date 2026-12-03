import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128CreateRelationalDatabaseHandler } from '../routes'

export const xAmzTargetLightsail20161128CreateRelationalDatabaseHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabase',
  postXAmzTargetLightsail20161128CreateRelationalDatabaseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
