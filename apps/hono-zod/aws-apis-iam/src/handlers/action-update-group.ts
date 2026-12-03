import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionUpdateGroupHandler = new Hono()
  .get(
    '/#Action=UpdateGroup',
    sValidator(
      'query',
      z.object({
        GroupName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        NewPath: z
          .string()
          .regex(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/)
          .min(1)
          .max(512)
          .exactOptional(),
        NewGroupName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        Action: z.literal('UpdateGroup'),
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
    '/#Action=UpdateGroup',
    sValidator(
      'query',
      z.object({ Action: z.literal('UpdateGroup'), Version: z.literal('2010-05-08') }),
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
