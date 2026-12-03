import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128CreateDiskSnapshotHandler } from '../routes'

export const xAmzTargetLightsail20161128CreateDiskSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.CreateDiskSnapshot',
  postXAmzTargetLightsail20161128CreateDiskSnapshotHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
