import { Hono } from 'hono'
import { postXAmzTargetAWSEventsUpdateEndpointHandler } from '../routes'

export const xAmzTargetAwsEventsUpdateEndpointHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.UpdateEndpoint',
  postXAmzTargetAWSEventsUpdateEndpointHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
