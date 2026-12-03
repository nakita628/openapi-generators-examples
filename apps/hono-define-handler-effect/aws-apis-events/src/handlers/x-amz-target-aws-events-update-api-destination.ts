import { Hono } from 'hono'
import { postXAmzTargetAWSEventsUpdateApiDestinationHandler } from '../routes'

export const xAmzTargetAwsEventsUpdateApiDestinationHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.UpdateApiDestination',
  postXAmzTargetAWSEventsUpdateApiDestinationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
