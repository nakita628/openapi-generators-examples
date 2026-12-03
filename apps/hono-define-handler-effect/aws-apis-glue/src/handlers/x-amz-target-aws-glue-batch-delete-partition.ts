import { Hono } from 'hono'
import { postXAmzTargetAWSGlueBatchDeletePartitionHandler } from '../routes'

export const xAmzTargetAwsGlueBatchDeletePartitionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.BatchDeletePartition',
  postXAmzTargetAWSGlueBatchDeletePartitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
