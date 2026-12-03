import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetKeyPairsHandler } from '../routes'

export const xAmzTargetLightsail20161128GetKeyPairsHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetKeyPairs',
  postXAmzTargetLightsail20161128GetKeyPairsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
