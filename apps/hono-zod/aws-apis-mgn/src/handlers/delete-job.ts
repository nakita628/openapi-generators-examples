import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const deleteJobHandler = new Hono().post(
  '/DeleteJob',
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
      jobID: z
        .string()
        .regex(/^mgnjob-[0-9a-zA-Z]{17}$/)
        .length(24)
        .meta({ description: 'Request to delete Job from service by Job ID.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
