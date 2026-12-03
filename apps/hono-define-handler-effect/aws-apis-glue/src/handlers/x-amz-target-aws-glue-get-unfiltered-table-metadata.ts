import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetUnfilteredTableMetadataHandler } from '../routes'

export const xAmzTargetAwsGlueGetUnfilteredTableMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata',
  postXAmzTargetAWSGlueGetUnfilteredTableMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
