import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const minuteUsageHandler = new Hono().post(
  '/minute-usage',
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
  sValidator(
    'json',
    z.object({
      month: z
        .int()
        .min(1)
        .max(12)
        .meta({ description: 'The month being requested, with a value of 1-12.' }),
      year: z
        .int()
        .min(2018)
        .max(3000)
        .meta({ description: 'The year being requested, in the format of YYYY.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
