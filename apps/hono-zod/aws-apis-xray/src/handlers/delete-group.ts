import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const deleteGroupHandler = new Hono().post(
  '/DeleteGroup',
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
      GroupName: z
        .string()
        .min(1)
        .max(32)
        .meta({ description: 'The case-sensitive name of the group.' })
        .exactOptional(),
      GroupARN: z
        .string()
        .min(1)
        .max(400)
        .meta({ description: 'The ARN of the group that was generated on creation.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
