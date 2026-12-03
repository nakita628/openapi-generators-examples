import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523DescribeApplicationVersionHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523DescribeApplicationVersionHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationVersion',
  postXAmzTargetKinesisAnalytics20180523DescribeApplicationVersionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
