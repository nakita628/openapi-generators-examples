import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128DeleteKnownHostKeysHandler } from '../routes'

export const xAmzTargetLightsail20161128DeleteKnownHostKeysHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.DeleteKnownHostKeys',
  postXAmzTargetLightsail20161128DeleteKnownHostKeysHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
