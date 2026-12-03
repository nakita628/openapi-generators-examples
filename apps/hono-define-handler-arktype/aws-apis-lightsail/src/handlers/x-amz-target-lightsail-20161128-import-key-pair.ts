import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128ImportKeyPairHandler } from '../routes'

export const xAmzTargetLightsail20161128ImportKeyPairHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.ImportKeyPair',
  postXAmzTargetLightsail20161128ImportKeyPairHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
