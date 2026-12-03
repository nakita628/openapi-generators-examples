import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const enterprisesHandler = new Hono().get(
  '/enterprises/:enterprise_id/device_pinners',
  sValidator('param', v.object({ enterprise_id: v.string() })),
  sValidator(
    'query',
    v.partial(
      v.object({
        marker: v.string(),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
        direction: v.picklist(['ASC', 'DESC']),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
