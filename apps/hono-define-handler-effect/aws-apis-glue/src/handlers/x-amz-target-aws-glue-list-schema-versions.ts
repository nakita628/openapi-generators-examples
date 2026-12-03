import { Hono } from 'hono'
import { postXAmzTargetAWSGlueListSchemaVersionsHandler } from '../routes'

export const xAmzTargetAwsGlueListSchemaVersionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListSchemaVersions',
  postXAmzTargetAWSGlueListSchemaVersionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
