import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionSetTopicAttributesHandler = new Hono()
  .get(
    '/#Action=SetTopicAttributes',
    sValidator(
      'query',
      v.object({
        TopicArn: v.string(),
        AttributeName: v.string(),
        AttributeValue: v.optional(v.string()),
        Action: v.literal('SetTopicAttributes'),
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
    '/#Action=SetTopicAttributes',
    sValidator(
      'query',
      v.object({ Action: v.literal('SetTopicAttributes'), Version: v.literal('2010-03-31') }),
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
