import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523DescribeApplicationSnapshotHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523DescribeApplicationSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationSnapshot',
  postXAmzTargetKinesisAnalytics20180523DescribeApplicationSnapshotHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
