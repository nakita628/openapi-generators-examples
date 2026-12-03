import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523DeleteApplicationSnapshotHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523DeleteApplicationSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationSnapshot',
  postXAmzTargetKinesisAnalytics20180523DeleteApplicationSnapshotHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
