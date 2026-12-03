import { Hono } from 'hono'
import { postXAmzTargetAWSGlueDeletePartitionHandler } from '../routes'

export const xAmzTargetAwsGlueDeletePartitionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeletePartition',
  postXAmzTargetAWSGlueDeletePartitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
