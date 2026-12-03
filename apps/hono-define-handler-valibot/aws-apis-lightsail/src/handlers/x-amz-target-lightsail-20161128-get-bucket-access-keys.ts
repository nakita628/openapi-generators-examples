import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetBucketAccessKeysHandler } from '../routes'

export const xAmzTargetLightsail20161128GetBucketAccessKeysHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetBucketAccessKeys',
  postXAmzTargetLightsail20161128GetBucketAccessKeysHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
