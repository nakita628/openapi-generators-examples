import { Hono } from 'hono'
import { postXAmzTargetAWSGlueBatchCreatePartitionHandler } from '../routes'

export const xAmzTargetAwsGlueBatchCreatePartitionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.BatchCreatePartition',
  postXAmzTargetAWSGlueBatchCreatePartitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
