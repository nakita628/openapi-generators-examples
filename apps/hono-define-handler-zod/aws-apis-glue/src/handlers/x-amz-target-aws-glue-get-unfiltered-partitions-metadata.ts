import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetUnfilteredPartitionsMetadataHandler } from '../routes'

export const xAmzTargetAwsGlueGetUnfilteredPartitionsMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata',
  postXAmzTargetAWSGlueGetUnfilteredPartitionsMetadataHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
