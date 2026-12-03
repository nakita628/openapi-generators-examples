import { Hono } from 'hono'
import { postXAmzTargetAWSEventsUpdateArchiveHandler } from '../routes'

export const xAmzTargetAwsEventsUpdateArchiveHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.UpdateArchive',
  postXAmzTargetAWSEventsUpdateArchiveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
