import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetRelationalDatabaseBlueprintsHandler } from '../routes'

export const xAmzTargetLightsail20161128GetRelationalDatabaseBlueprintsHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBlueprints',
  postXAmzTargetLightsail20161128GetRelationalDatabaseBlueprintsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
