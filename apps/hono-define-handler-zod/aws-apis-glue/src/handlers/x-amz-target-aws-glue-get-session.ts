import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetSessionHandler } from '../routes'

export const xAmzTargetAwsGlueGetSessionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetSession',
  postXAmzTargetAWSGlueGetSessionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
