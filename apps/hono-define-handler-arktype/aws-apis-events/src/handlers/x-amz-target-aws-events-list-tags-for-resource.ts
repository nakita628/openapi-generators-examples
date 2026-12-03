import { Hono } from 'hono'
import { postXAmzTargetAWSEventsListTagsForResourceHandler } from '../routes'

export const xAmzTargetAwsEventsListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListTagsForResource',
  postXAmzTargetAWSEventsListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
