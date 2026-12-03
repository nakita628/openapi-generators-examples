import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetSchemaHandler } from '../routes'

export const xAmzTargetAwsGlueGetSchemaHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetSchema',
  postXAmzTargetAWSGlueGetSchemaHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
