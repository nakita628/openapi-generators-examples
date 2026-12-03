import { Hono } from 'hono'
import { postXAmzTargetAWSGlueUpdateCrawlerScheduleHandler } from '../routes'

export const xAmzTargetAwsGlueUpdateCrawlerScheduleHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule',
  postXAmzTargetAWSGlueUpdateCrawlerScheduleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
