import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionDeleteApplicationVersionHandler = new Hono()
  .get(
    '/#Action=DeleteApplicationVersion',
    sValidator(
      'query',
      z.object({
        ApplicationName: z.string().min(1).max(100),
        VersionLabel: z.string().min(1).max(100),
        DeleteSourceBundle: z.stringbool().exactOptional(),
        Action: z.literal('DeleteApplicationVersion'),
        Version: z.literal('2010-12-01'),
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
    '/#Action=DeleteApplicationVersion',
    sValidator(
      'query',
      z.object({ Action: z.literal('DeleteApplicationVersion'), Version: z.literal('2010-12-01') }),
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
