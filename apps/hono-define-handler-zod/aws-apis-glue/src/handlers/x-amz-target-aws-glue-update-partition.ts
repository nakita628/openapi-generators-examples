import { Hono } from 'hono'
import { postXAmzTargetAWSGlueUpdatePartitionHandler } from '../routes'

export const xAmzTargetAwsGlueUpdatePartitionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdatePartition',
  postXAmzTargetAWSGlueUpdatePartitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
