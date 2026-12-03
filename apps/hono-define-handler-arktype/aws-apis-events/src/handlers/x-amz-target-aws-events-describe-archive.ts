import { Hono } from 'hono'
import { postXAmzTargetAWSEventsDescribeArchiveHandler } from '../routes'

export const xAmzTargetAwsEventsDescribeArchiveHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DescribeArchive',
  postXAmzTargetAWSEventsDescribeArchiveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
