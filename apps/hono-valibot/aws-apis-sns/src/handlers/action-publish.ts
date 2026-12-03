import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { MessageAttributeValueSchema } from '../components'

export const actionPublishHandler = new Hono()
  .get(
    '/#Action=Publish',
    sValidator(
      'query',
      v.object({
        TopicArn: v.optional(v.string()),
        TargetArn: v.optional(v.string()),
        PhoneNumber: v.optional(v.string()),
        Message: v.string(),
        Subject: v.optional(v.string()),
        MessageStructure: v.optional(v.string()),
        MessageAttributes: v.optional(v.record(v.string(), MessageAttributeValueSchema)),
        MessageDeduplicationId: v.optional(v.string()),
        MessageGroupId: v.optional(v.string()),
        Action: v.literal('Publish'),
        Version: v.literal('2010-03-31'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=Publish',
    sValidator(
      'query',
      v.object({ Action: v.literal('Publish'), Version: v.literal('2010-03-31') }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
