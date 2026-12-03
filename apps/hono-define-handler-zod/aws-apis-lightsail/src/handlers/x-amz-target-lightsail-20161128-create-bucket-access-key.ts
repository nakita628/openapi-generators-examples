import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128CreateBucketAccessKeyHandler } from '../routes'

export const xAmzTargetLightsail20161128CreateBucketAccessKeyHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.CreateBucketAccessKey',
  postXAmzTargetLightsail20161128CreateBucketAccessKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
