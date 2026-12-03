import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { VehicleProfileIdSchema } from '../components'

export const isochroneHandler = new Hono().get(
  '/isochrone',
  sValidator(
    'query',
    z.object({
      point: z.string(),
      time_limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(600)
        .exactOptional(),
      distance_limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      vehicle: VehicleProfileIdSchema.exactOptional(),
      buckets: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      reverse_flow: z.stringbool().default(false).exactOptional(),
      weighting: z.enum(['fastest', 'shortest']).default('fastest').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
