import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetBlueprintsHandler } from '../routes'

export const xAmzTargetLightsail20161128GetBlueprintsHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetBlueprints',
  postXAmzTargetLightsail20161128GetBlueprintsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
