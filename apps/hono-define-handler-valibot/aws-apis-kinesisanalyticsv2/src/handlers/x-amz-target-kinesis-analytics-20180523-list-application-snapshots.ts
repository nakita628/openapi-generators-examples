import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523ListApplicationSnapshotsHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523ListApplicationSnapshotsHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationSnapshots',
  postXAmzTargetKinesisAnalytics20180523ListApplicationSnapshotsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
