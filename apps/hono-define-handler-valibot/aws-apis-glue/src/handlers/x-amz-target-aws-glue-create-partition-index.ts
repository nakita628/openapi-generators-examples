import { Hono } from 'hono'
import { postXAmzTargetAWSGlueCreatePartitionIndexHandler } from '../routes'

export const xAmzTargetAwsGlueCreatePartitionIndexHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreatePartitionIndex',
  postXAmzTargetAWSGlueCreatePartitionIndexHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
