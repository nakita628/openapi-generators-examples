import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionDeleteCustomDbEngineVersionHandler = new Hono()
  .get(
    '/#Action=DeleteCustomDBEngineVersion',
    sValidator(
      'query',
      z.object({
        Engine: z
          .string()
          .regex(/^[A-Za-z0-9-]{1,35}$/)
          .min(1)
          .max(35),
        EngineVersion: z
          .string()
          .regex(/^[a-z0-9_.-]{1,60}$/)
          .min(1)
          .max(60),
        Action: z.literal('DeleteCustomDBEngineVersion'),
        Version: z.literal('2014-10-31'),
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
    '/#Action=DeleteCustomDBEngineVersion',
    sValidator(
      'query',
      z.object({
        Action: z.literal('DeleteCustomDBEngineVersion'),
        Version: z.literal('2014-10-31'),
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
