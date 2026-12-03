import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetRelationalDatabaseEventsHandler } from '../routes'

export const xAmzTargetLightsail20161128GetRelationalDatabaseEventsHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseEvents',
  postXAmzTargetLightsail20161128GetRelationalDatabaseEventsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
