import { Hono } from 'hono'
import { postXAmzTargetAWSEventsPutTargetsHandler } from '../routes'

export const xAmzTargetAwsEventsPutTargetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.PutTargets',
  postXAmzTargetAWSEventsPutTargetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
