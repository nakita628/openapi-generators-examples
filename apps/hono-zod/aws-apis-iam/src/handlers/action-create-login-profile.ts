import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionCreateLoginProfileHandler = new Hono()
  .get(
    '/#Action=CreateLoginProfile',
    sValidator(
      'query',
      z.object({
        UserName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(64),
        Password: z
          .string()
          .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
          .min(1)
          .max(128),
        PasswordResetRequired: z.stringbool().exactOptional(),
        Action: z.literal('CreateLoginProfile'),
        Version: z.literal('2010-05-08'),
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
    '/#Action=CreateLoginProfile',
    sValidator(
      'query',
      z.object({ Action: z.literal('CreateLoginProfile'), Version: z.literal('2010-05-08') }),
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
