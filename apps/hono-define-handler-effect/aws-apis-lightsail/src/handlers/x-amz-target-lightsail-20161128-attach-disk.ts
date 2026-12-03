import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128AttachDiskHandler } from '../routes'

export const xAmzTargetLightsail20161128AttachDiskHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.AttachDisk',
  postXAmzTargetLightsail20161128AttachDiskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
