import { Hono } from 'hono'
import { postXAmzTargetAWSGlueRemoveSchemaVersionMetadataHandler } from '../routes'

export const xAmzTargetAwsGlueRemoveSchemaVersionMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata',
  postXAmzTargetAWSGlueRemoveSchemaVersionMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
