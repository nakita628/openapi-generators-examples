import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetKeyPairHandler } from '../routes'

export const xAmzTargetLightsail20161128GetKeyPairHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetKeyPair',
  postXAmzTargetLightsail20161128GetKeyPairHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
