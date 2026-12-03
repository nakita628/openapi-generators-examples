import { Hono } from 'hono'
import { postXAmzTargetAWSGlueUpdateSchemaHandler } from '../routes'

export const xAmzTargetAwsGlueUpdateSchemaHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateSchema',
  postXAmzTargetAWSGlueUpdateSchemaHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
