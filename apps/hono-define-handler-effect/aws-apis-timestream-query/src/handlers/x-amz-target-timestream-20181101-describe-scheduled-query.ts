import { Hono } from 'hono'
import { postXAmzTargetTimestream20181101DescribeScheduledQueryHandler } from '../routes'

export const xAmzTargetTimestream20181101DescribeScheduledQueryHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery',
  postXAmzTargetTimestream20181101DescribeScheduledQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
