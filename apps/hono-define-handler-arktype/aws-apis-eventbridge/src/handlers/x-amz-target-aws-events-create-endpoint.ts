import { Hono } from 'hono'
import { postXAmzTargetAWSEventsCreateEndpointHandler } from '../routes'

export const xAmzTargetAwsEventsCreateEndpointHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.CreateEndpoint',
  postXAmzTargetAWSEventsCreateEndpointHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
