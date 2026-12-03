import { Hono } from 'hono'
import { postXAmzTargetAWSEventsTagResourceHandler } from '../routes'

export const xAmzTargetAwsEventsTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.TagResource',
  postXAmzTargetAWSEventsTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
