import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128CreateDiskHandler } from '../routes'

export const xAmzTargetLightsail20161128CreateDiskHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.CreateDisk',
  postXAmzTargetLightsail20161128CreateDiskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
