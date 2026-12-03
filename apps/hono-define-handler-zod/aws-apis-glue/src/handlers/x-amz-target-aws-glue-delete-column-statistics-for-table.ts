import { Hono } from 'hono'
import { postXAmzTargetAWSGlueDeleteColumnStatisticsForTableHandler } from '../routes'

export const xAmzTargetAwsGlueDeleteColumnStatisticsForTableHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable',
  postXAmzTargetAWSGlueDeleteColumnStatisticsForTableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
