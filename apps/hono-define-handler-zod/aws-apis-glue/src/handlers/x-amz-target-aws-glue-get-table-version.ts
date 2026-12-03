import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetTableVersionHandler } from '../routes'

export const xAmzTargetAwsGlueGetTableVersionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetTableVersion',
  postXAmzTargetAWSGlueGetTableVersionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
