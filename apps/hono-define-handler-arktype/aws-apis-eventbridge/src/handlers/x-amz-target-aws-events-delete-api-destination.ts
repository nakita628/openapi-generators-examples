import { Hono } from 'hono'
import { postXAmzTargetAWSEventsDeleteApiDestinationHandler } from '../routes'

export const xAmzTargetAwsEventsDeleteApiDestinationHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DeleteApiDestination',
  postXAmzTargetAWSEventsDeleteApiDestinationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
