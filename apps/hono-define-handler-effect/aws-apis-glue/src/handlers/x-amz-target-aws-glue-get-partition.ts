import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetPartitionHandler } from '../routes'

export const xAmzTargetAwsGlueGetPartitionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetPartition',
  postXAmzTargetAWSGlueGetPartitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
