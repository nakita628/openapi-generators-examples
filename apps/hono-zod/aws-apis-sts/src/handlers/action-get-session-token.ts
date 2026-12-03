import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionGetSessionTokenHandler = new Hono()
  .get(
    '/#Action=GetSessionToken',
    sValidator(
      'query',
      z.object({
        DurationSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(900).max(129600),
          )
          .exactOptional(),
        SerialNumber: z
          .string()
          .regex(/[\w+=\/:,.@-]*/)
          .min(9)
          .max(256)
          .exactOptional(),
        TokenCode: z.string().regex(/[\d]*/).length(6).exactOptional(),
        Action: z.literal('GetSessionToken'),
        Version: z.literal('2011-06-15'),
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
    '/#Action=GetSessionToken',
    sValidator(
      'query',
      z.object({ Action: z.literal('GetSessionToken'), Version: z.literal('2011-06-15') }),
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
