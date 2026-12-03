import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const matchHandler = new Hono().post(
  '/match',
  sValidator(
    'query',
    z.object({
      gps_accuracy: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      vehicle: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
