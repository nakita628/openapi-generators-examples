import { Hono } from 'hono'
import { postXAmzTargetAWSGlueStopSessionHandler } from '../routes'

export const xAmzTargetAwsGlueStopSessionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StopSession',
  postXAmzTargetAWSGlueStopSessionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
