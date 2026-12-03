import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetSchemaVersionsDiffHandler } from '../routes'

export const xAmzTargetAwsGlueGetSchemaVersionsDiffHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff',
  postXAmzTargetAWSGlueGetSchemaVersionsDiffHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
