import { Hono } from 'hono'
import { postXAmzTargetAWSEventsCreateArchiveHandler } from '../routes'

export const xAmzTargetAwsEventsCreateArchiveHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.CreateArchive',
  postXAmzTargetAWSEventsCreateArchiveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
