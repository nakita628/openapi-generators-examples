import { Hono } from 'hono'
import { postXAmzTargetAWSEventsListArchivesHandler } from '../routes'

export const xAmzTargetAwsEventsListArchivesHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListArchives',
  postXAmzTargetAWSEventsListArchivesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
