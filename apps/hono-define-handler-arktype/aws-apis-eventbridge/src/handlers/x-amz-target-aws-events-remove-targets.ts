import { Hono } from 'hono'
import { postXAmzTargetAWSEventsRemoveTargetsHandler } from '../routes'

export const xAmzTargetAwsEventsRemoveTargetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.RemoveTargets',
  postXAmzTargetAWSEventsRemoveTargetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
