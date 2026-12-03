import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128DeleteDiskHandler } from '../routes'

export const xAmzTargetLightsail20161128DeleteDiskHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.DeleteDisk',
  postXAmzTargetLightsail20161128DeleteDiskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
