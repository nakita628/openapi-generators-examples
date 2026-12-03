import { Hono } from 'hono'
import { postXAmzTargetAWSGlueCreateSchemaHandler } from '../routes'

export const xAmzTargetAwsGlueCreateSchemaHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateSchema',
  postXAmzTargetAWSGlueCreateSchemaHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
