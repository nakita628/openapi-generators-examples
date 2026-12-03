import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagSchema } from '../components'

export const actionCreateVirtualMfaDeviceHandler = new Hono()
  .get(
    '/#Action=CreateVirtualMFADevice',
    sValidator(
      'query',
      v.object({
        Path: v.optional(
          v.pipe(
            v.string(),
            v.regex(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/),
            v.minCodePoints(1),
            v.maxCodePoints(512),
          ),
        ),
        VirtualMFADeviceName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1)),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagSchema),
            v.maxLength(50),
          ),
        ),
        Action: v.literal('CreateVirtualMFADevice'),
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
    '/#Action=CreateVirtualMFADevice',
    sValidator(
      'query',
      v.object({ Action: v.literal('CreateVirtualMFADevice'), Version: v.literal('2010-05-08') }),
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
