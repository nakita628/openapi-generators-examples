import { Hono } from 'hono'
import { postXAmzTargetAWSGlueUpdateJobHandler } from '../routes'

export const xAmzTargetAwsGlueUpdateJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateJob',
  postXAmzTargetAWSGlueUpdateJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
