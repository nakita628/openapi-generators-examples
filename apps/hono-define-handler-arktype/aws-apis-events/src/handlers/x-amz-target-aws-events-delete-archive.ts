import { Hono } from 'hono'
import { postXAmzTargetAWSEventsDeleteArchiveHandler } from '../routes'

export const xAmzTargetAwsEventsDeleteArchiveHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DeleteArchive',
  postXAmzTargetAWSEventsDeleteArchiveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
