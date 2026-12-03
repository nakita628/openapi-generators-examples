import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StopCrawlerScheduleRequestSchema } from '../components'

export const xAmzTargetAwsGlueStopCrawlerScheduleHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StopCrawlerSchedule',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSGlue.StopCrawlerSchedule'),
    }),
  ),
  sValidator('json', StopCrawlerScheduleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
