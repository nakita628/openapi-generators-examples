import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20150814DescribeApplicationHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20150814DescribeApplicationHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20150814.DescribeApplication',
  postXAmzTargetKinesisAnalytics20150814DescribeApplicationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
