import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128DetachDiskHandler } from '../routes'

export const xAmzTargetLightsail20161128DetachDiskHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.DetachDisk',
  postXAmzTargetLightsail20161128DetachDiskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
