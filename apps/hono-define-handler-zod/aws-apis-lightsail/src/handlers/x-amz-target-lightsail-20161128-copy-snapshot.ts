import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128CopySnapshotHandler } from '../routes'

export const xAmzTargetLightsail20161128CopySnapshotHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.CopySnapshot',
  postXAmzTargetLightsail20161128CopySnapshotHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
