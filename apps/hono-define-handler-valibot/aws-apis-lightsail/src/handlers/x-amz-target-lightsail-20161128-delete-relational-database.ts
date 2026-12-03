import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128DeleteRelationalDatabaseHandler } from '../routes'

export const xAmzTargetLightsail20161128DeleteRelationalDatabaseHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabase',
  postXAmzTargetLightsail20161128DeleteRelationalDatabaseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
