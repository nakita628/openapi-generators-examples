import { Hono } from 'hono'
import { postXAmzTargetAWSGlueUpdateColumnStatisticsForTableHandler } from '../routes'

export const xAmzTargetAwsGlueUpdateColumnStatisticsForTableHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable',
  postXAmzTargetAWSGlueUpdateColumnStatisticsForTableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
