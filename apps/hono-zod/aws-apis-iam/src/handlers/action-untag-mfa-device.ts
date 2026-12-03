import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagKeyTypeSchema } from '../components'

export const actionUntagMfaDeviceHandler = new Hono()
  .get(
    '/#Action=UntagMFADevice',
    sValidator(
      'query',
      z.object({
        SerialNumber: z
          .string()
          .regex(/[\w+=\/:,.@-]+/)
          .min(9)
          .max(256),
        TagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagKeyTypeSchema).max(50),
        ),
        Action: z.literal('UntagMFADevice'),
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
    '/#Action=UntagMFADevice',
    sValidator(
      'query',
      z.object({ Action: z.literal('UntagMFADevice'), Version: z.literal('2010-05-08') }),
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
