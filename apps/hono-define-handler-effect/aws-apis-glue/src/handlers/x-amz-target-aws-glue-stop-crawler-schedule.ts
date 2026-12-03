import { Hono } from 'hono'
import { postXAmzTargetAWSGlueStopCrawlerScheduleHandler } from '../routes'

export const xAmzTargetAwsGlueStopCrawlerScheduleHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StopCrawlerSchedule',
  postXAmzTargetAWSGlueStopCrawlerScheduleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
