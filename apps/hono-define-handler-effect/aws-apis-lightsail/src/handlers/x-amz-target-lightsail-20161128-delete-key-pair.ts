import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128DeleteKeyPairHandler } from '../routes'

export const xAmzTargetLightsail20161128DeleteKeyPairHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.DeleteKeyPair',
  postXAmzTargetLightsail20161128DeleteKeyPairHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
