import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128CreateKeyPairHandler } from '../routes'

export const xAmzTargetLightsail20161128CreateKeyPairHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.CreateKeyPair',
  postXAmzTargetLightsail20161128CreateKeyPairHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
