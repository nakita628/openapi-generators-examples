import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523CreateApplicationSnapshotHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523CreateApplicationSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationSnapshot',
  postXAmzTargetKinesisAnalytics20180523CreateApplicationSnapshotHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
