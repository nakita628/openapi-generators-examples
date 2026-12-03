import { Hono } from 'hono'
import { postXAmzTargetAWSGlueDeleteSchemaVersionsHandler } from '../routes'

export const xAmzTargetAwsGlueDeleteSchemaVersionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteSchemaVersions',
  postXAmzTargetAWSGlueDeleteSchemaVersionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
