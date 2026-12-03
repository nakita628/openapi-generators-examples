import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionDecodeAuthorizationMessageHandler = new Hono()
  .get(
    '/#Action=DecodeAuthorizationMessage',
    sValidator(
      'query',
      v.object({
        EncodedMessage: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10240)),
        Action: v.literal('DecodeAuthorizationMessage'),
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
    '/#Action=DecodeAuthorizationMessage',
    sValidator(
      'query',
      v.object({
        Action: v.literal('DecodeAuthorizationMessage'),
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
