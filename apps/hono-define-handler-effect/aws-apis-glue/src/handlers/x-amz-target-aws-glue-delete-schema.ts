import { Hono } from 'hono'
import { postXAmzTargetAWSGlueDeleteSchemaHandler } from '../routes'

export const xAmzTargetAwsGlueDeleteSchemaHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteSchema',
  postXAmzTargetAWSGlueDeleteSchemaHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
