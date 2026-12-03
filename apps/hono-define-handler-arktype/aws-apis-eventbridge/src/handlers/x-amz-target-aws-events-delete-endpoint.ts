import { Hono } from 'hono'
import { postXAmzTargetAWSEventsDeleteEndpointHandler } from '../routes'

export const xAmzTargetAwsEventsDeleteEndpointHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DeleteEndpoint',
  postXAmzTargetAWSEventsDeleteEndpointHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
