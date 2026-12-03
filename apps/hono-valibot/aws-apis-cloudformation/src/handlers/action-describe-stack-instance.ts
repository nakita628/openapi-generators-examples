import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionDescribeStackInstanceHandler = new Hono()
  .get(
    '/#Action=DescribeStackInstance',
    sValidator(
      'query',
      v.object({
        StackSetName: v.string(),
        StackInstanceAccount: v.pipe(v.string(), v.regex(/^[0-9]{12}$/)),
        StackInstanceRegion: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,128}$/)),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        Action: v.literal('DescribeStackInstance'),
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
    '/#Action=DescribeStackInstance',
    sValidator(
      'query',
      v.object({ Action: v.literal('DescribeStackInstance'), Version: v.literal('2010-05-15') }),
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
