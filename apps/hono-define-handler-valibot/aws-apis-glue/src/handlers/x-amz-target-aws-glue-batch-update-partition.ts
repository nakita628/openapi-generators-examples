import { Hono } from 'hono'
import { postXAmzTargetAWSGlueBatchUpdatePartitionHandler } from '../routes'

export const xAmzTargetAwsGlueBatchUpdatePartitionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.BatchUpdatePartition',
  postXAmzTargetAWSGlueBatchUpdatePartitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
