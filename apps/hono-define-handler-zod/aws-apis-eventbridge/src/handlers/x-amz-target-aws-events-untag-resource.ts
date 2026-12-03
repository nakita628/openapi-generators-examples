import { Hono } from 'hono'
import { postXAmzTargetAWSEventsUntagResourceHandler } from '../routes'

export const xAmzTargetAwsEventsUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.UntagResource',
  postXAmzTargetAWSEventsUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
