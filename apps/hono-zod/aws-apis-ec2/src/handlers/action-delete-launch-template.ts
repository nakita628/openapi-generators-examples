import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionDeleteLaunchTemplateHandler = new Hono()
  .get(
    '/#Action=DeleteLaunchTemplate',
    sValidator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        LaunchTemplateId: z.string().exactOptional(),
        LaunchTemplateName: z
          .string()
          .regex(/[a-zA-Z0-9\(\)\.\-\/_]+/)
          .min(3)
          .max(128)
          .exactOptional(),
        Action: z.literal('DeleteLaunchTemplate'),
        Version: z.literal('2016-11-15'),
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
    '/#Action=DeleteLaunchTemplate',
    sValidator(
      'query',
      z.object({ Action: z.literal('DeleteLaunchTemplate'), Version: z.literal('2016-11-15') }),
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
