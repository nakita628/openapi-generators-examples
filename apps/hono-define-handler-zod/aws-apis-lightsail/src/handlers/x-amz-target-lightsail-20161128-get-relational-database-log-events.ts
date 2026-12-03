import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetRelationalDatabaseLogEventsHandler } from '../routes'

export const xAmzTargetLightsail20161128GetRelationalDatabaseLogEventsHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogEvents',
  postXAmzTargetLightsail20161128GetRelationalDatabaseLogEventsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
