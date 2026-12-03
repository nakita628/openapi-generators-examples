import { Hono } from 'hono'
import { postXAmzTargetAWSGlueCreatePartitionHandler } from '../routes'

export const xAmzTargetAwsGlueCreatePartitionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreatePartition',
  postXAmzTargetAWSGlueCreatePartitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
