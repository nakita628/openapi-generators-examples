import { Hono } from 'hono'
import { postXAmzTargetAWSGlueStartCrawlerScheduleHandler } from '../routes'

export const xAmzTargetAwsGlueStartCrawlerScheduleHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StartCrawlerSchedule',
  postXAmzTargetAWSGlueStartCrawlerScheduleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
