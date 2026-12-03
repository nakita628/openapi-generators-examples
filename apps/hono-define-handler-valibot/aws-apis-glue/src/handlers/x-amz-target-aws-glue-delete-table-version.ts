import { Hono } from 'hono'
import { postXAmzTargetAWSGlueDeleteTableVersionHandler } from '../routes'

export const xAmzTargetAwsGlueDeleteTableVersionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteTableVersion',
  postXAmzTargetAWSGlueDeleteTableVersionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
