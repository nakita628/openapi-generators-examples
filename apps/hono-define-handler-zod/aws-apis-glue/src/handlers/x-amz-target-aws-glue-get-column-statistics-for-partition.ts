import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetColumnStatisticsForPartitionHandler } from '../routes'

export const xAmzTargetAwsGlueGetColumnStatisticsForPartitionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition',
  postXAmzTargetAWSGlueGetColumnStatisticsForPartitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
