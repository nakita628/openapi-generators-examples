import { Hono } from 'hono'
import { postXAmzTargetAWSEventsListEndpointsHandler } from '../routes'

export const xAmzTargetAwsEventsListEndpointsHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListEndpoints',
  postXAmzTargetAWSEventsListEndpointsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
