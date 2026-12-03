import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523DescribeApplicationHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523DescribeApplicationHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplication',
  postXAmzTargetKinesisAnalytics20180523DescribeApplicationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
