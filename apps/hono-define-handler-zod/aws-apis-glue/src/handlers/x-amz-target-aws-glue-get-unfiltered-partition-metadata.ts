import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetUnfilteredPartitionMetadataHandler } from '../routes'

export const xAmzTargetAwsGlueGetUnfilteredPartitionMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata',
  postXAmzTargetAWSGlueGetUnfilteredPartitionMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
