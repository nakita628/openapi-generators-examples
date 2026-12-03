import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetColumnStatisticsForTableHandler } from '../routes'

export const xAmzTargetAwsGlueGetColumnStatisticsForTableHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable',
  postXAmzTargetAWSGlueGetColumnStatisticsForTableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
