import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionDescribeStackEventsHandler = new Hono()
  .get(
    '/#Action=DescribeStackEvents',
    sValidator(
      'query',
      v.object({
        StackName: v.optional(v.string()),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        Action: v.literal('DescribeStackEvents'),
        Version: v.literal('2010-05-15'),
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
    '/#Action=DescribeStackEvents',
    sValidator(
      'query',
      v.object({
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeStackEvents'),
        Version: v.literal('2010-05-15'),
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
