import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagKeyTypeSchema } from '../components'

export const actionUntagMfaDeviceHandler = new Hono()
  .get(
    '/#Action=UntagMFADevice',
    sValidator(
      'query',
      v.object({
        SerialNumber: v.pipe(
          v.string(),
          v.regex(/[\w+=\/:,.@-]+/),
          v.minCodePoints(9),
          v.maxCodePoints(256),
        ),
        TagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeyTypeSchema),
          v.maxLength(50),
        ),
        Action: v.literal('UntagMFADevice'),
        Version: v.literal('2010-05-08'),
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
    '/#Action=UntagMFADevice',
    sValidator(
      'query',
      v.object({ Action: v.literal('UntagMFADevice'), Version: v.literal('2010-05-08') }),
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
