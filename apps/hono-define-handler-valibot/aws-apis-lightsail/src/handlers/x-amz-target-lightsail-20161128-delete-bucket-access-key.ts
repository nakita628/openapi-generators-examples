import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128DeleteBucketAccessKeyHandler } from '../routes'

export const xAmzTargetLightsail20161128DeleteBucketAccessKeyHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.DeleteBucketAccessKey',
  postXAmzTargetLightsail20161128DeleteBucketAccessKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
