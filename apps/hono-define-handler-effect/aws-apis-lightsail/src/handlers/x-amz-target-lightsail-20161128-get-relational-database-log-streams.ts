import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetRelationalDatabaseLogStreamsHandler } from '../routes'

export const xAmzTargetLightsail20161128GetRelationalDatabaseLogStreamsHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogStreams',
  postXAmzTargetLightsail20161128GetRelationalDatabaseLogStreamsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
