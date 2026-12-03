import { Hono } from 'hono'
import { postXAmzTargetAWSGluePutSchemaVersionMetadataHandler } from '../routes'

export const xAmzTargetAwsGluePutSchemaVersionMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata',
  postXAmzTargetAWSGluePutSchemaVersionMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
