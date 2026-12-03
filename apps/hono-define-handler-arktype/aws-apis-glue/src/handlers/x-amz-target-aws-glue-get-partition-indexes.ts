import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetPartitionIndexesHandler } from '../routes'

export const xAmzTargetAwsGlueGetPartitionIndexesHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetPartitionIndexes',
  postXAmzTargetAWSGlueGetPartitionIndexesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
