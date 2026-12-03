import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128StartRelationalDatabaseHandler } from '../routes'

export const xAmzTargetLightsail20161128StartRelationalDatabaseHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.StartRelationalDatabase',
  postXAmzTargetLightsail20161128StartRelationalDatabaseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
