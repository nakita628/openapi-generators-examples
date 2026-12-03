import { Hono } from 'hono'
import { postXAmzTargetAWSGlueQuerySchemaVersionMetadataHandler } from '../routes'

export const xAmzTargetAwsGlueQuerySchemaVersionMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata',
  postXAmzTargetAWSGlueQuerySchemaVersionMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
