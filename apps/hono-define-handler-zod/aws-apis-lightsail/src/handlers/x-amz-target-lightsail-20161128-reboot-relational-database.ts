import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128RebootRelationalDatabaseHandler } from '../routes'

export const xAmzTargetLightsail20161128RebootRelationalDatabaseHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.RebootRelationalDatabase',
  postXAmzTargetLightsail20161128RebootRelationalDatabaseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
