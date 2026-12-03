import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v1Handler = new Hono().get(
  '/v1/agreements',
  sValidator(
    'query',
    z.object({
      keys: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  ),
  sValidator(
    'header',
    z.object({
      'x-private-label-id': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'x-market-id': z.string().default('en-US').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
