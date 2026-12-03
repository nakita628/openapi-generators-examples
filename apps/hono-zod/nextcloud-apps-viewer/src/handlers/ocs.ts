import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ocsHandler = new Hono().put(
  '/ocs/v2.php/apps/viewer/api/v1/config/:key',
  sValidator('param', z.object({ key: z.string() })),
  sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
  sValidator(
    'json',
    z.object({
      value: z
        .xor([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.boolean(),
        ])
        .meta({
          description:
            'Its new value: a number for a setting with a range, true or false for a toggle',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
