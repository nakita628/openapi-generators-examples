import { Hono } from 'hono'
import { postXAmzTargetAWSGlueBatchGetPartitionHandler } from '../routes'

export const xAmzTargetAwsGlueBatchGetPartitionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.BatchGetPartition',
  postXAmzTargetAWSGlueBatchGetPartitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
