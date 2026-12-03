import { Hono } from 'hono'
import { postXAmzTargetAWSGlueCreateSessionHandler } from '../routes'

export const xAmzTargetAwsGlueCreateSessionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateSession',
  postXAmzTargetAWSGlueCreateSessionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
