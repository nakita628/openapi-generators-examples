import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionGetAccessKeyInfoHandler = new Hono()
  .get(
    '/#Action=GetAccessKeyInfo',
    sValidator(
      'query',
      v.object({
        AccessKeyId: v.pipe(
          v.string(),
          v.regex(/[\w]*/),
          v.minCodePoints(16),
          v.maxCodePoints(128),
        ),
        Action: v.literal('GetAccessKeyInfo'),
        Version: v.literal('2011-06-15'),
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
    '/#Action=GetAccessKeyInfo',
    sValidator(
      'query',
      v.object({ Action: v.literal('GetAccessKeyInfo'), Version: v.literal('2011-06-15') }),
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
