import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { XmlStringMaxLen255Schema } from '../components'

export const actionPutNotificationConfigurationHandler = new Hono()
  .get(
    '/#Action=PutNotificationConfiguration',
    sValidator(
      'query',
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        TopicARN: z.string().min(1).max(255),
        NotificationTypes: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(XmlStringMaxLen255Schema),
        ),
        Action: z.literal('PutNotificationConfiguration'),
        Version: z.literal('2011-01-01'),
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=PutNotificationConfiguration',
    sValidator(
      'query',
      z.object({
        Action: z.literal('PutNotificationConfiguration'),
        Version: z.literal('2011-01-01'),
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
