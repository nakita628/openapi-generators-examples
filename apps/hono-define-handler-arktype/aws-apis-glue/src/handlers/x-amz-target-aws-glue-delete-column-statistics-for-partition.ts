import { Hono } from 'hono'
import { postXAmzTargetAWSGlueDeleteColumnStatisticsForPartitionHandler } from '../routes'

export const xAmzTargetAwsGlueDeleteColumnStatisticsForPartitionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition',
  postXAmzTargetAWSGlueDeleteColumnStatisticsForPartitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
