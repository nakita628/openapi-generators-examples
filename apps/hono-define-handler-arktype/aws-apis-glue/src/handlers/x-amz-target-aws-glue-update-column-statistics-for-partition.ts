import { Hono } from 'hono'
import { postXAmzTargetAWSGlueUpdateColumnStatisticsForPartitionHandler } from '../routes'

export const xAmzTargetAwsGlueUpdateColumnStatisticsForPartitionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition',
  postXAmzTargetAWSGlueUpdateColumnStatisticsForPartitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
