import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const hostReputationHandler = new Hono().get(
  '/host-reputation',
  sValidator(
    'query',
    z.object({
      host: z.string(),
      'list-rating': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(3)
        .exactOptional(),
      zones: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
