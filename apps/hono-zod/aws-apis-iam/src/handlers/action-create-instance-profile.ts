import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagSchema } from '../components'

export const actionCreateInstanceProfileHandler = new Hono()
  .get(
    '/#Action=CreateInstanceProfile',
    sValidator(
      'query',
      z.object({
        InstanceProfileName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        Path: z
          .string()
          .regex(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/)
          .min(1)
          .max(512)
          .exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TagSchema).max(50),
          )
          .exactOptional(),
        Action: z.literal('CreateInstanceProfile'),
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
    '/#Action=CreateInstanceProfile',
    sValidator(
      'query',
      z.object({ Action: z.literal('CreateInstanceProfile'), Version: z.literal('2010-05-08') }),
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
