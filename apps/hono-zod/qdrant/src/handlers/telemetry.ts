import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const telemetryHandler = new Hono().get(
  '/telemetry',
  sValidator(
    'query',
    z.object({
      anonymize: z.stringbool().exactOptional(),
      details_level: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      per_collection: z.stringbool().exactOptional(),
      timeout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(60)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
