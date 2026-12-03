import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetSchemaVersionHandler } from '../routes'

export const xAmzTargetAwsGlueGetSchemaVersionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetSchemaVersion',
  postXAmzTargetAWSGlueGetSchemaVersionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
