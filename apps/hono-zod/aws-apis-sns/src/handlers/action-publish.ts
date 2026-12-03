import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { MessageAttributeValueSchema } from '../components'

export const actionPublishHandler = new Hono()
  .get(
    '/#Action=Publish',
    sValidator(
      'query',
      z.object({
        TopicArn: z.string().exactOptional(),
        TargetArn: z.string().exactOptional(),
        PhoneNumber: z.string().exactOptional(),
        Message: z.string(),
        Subject: z.string().exactOptional(),
        MessageStructure: z.string().exactOptional(),
        MessageAttributes: z.record(z.string(), MessageAttributeValueSchema).exactOptional(),
        MessageDeduplicationId: z.string().exactOptional(),
        MessageGroupId: z.string().exactOptional(),
        Action: z.literal('Publish'),
        Version: z.literal('2010-03-31'),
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
    '/#Action=Publish',
    sValidator(
      'query',
      z.object({ Action: z.literal('Publish'), Version: z.literal('2010-03-31') }),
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
