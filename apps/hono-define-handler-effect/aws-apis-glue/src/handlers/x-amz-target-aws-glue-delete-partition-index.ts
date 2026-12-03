import { Hono } from 'hono'
import { postXAmzTargetAWSGlueDeletePartitionIndexHandler } from '../routes'

export const xAmzTargetAwsGlueDeletePartitionIndexHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeletePartitionIndex',
  postXAmzTargetAWSGlueDeletePartitionIndexHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
