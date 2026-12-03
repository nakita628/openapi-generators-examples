import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128UpdateRelationalDatabaseHandler } from '../routes'

export const xAmzTargetLightsail20161128UpdateRelationalDatabaseHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabase',
  postXAmzTargetLightsail20161128UpdateRelationalDatabaseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
