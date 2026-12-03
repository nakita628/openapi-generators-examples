import { Hono } from 'hono'
import { postXAmzTargetAWSEventsCreateApiDestinationHandler } from '../routes'

export const xAmzTargetAwsEventsCreateApiDestinationHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.CreateApiDestination',
  postXAmzTargetAWSEventsCreateApiDestinationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
