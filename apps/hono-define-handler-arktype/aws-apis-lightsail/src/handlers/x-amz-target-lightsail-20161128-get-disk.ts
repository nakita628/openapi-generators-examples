import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetDiskHandler } from '../routes'

export const xAmzTargetLightsail20161128GetDiskHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetDisk',
  postXAmzTargetLightsail20161128GetDiskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
