import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getFastestDeparturesByCrsHandler = new Hono().get(
  '/getFastestDeparturesByCRS/:CRS',
  sValidator('param', z.object({ CRS: z.string().length(3) })),
  sValidator(
    'query',
    z.object({
      apiKey: z.string(),
      filterList: z.string(),
      timeOffset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-239).max(119),
        )
        .default(0)
        .exactOptional(),
      timeWindow: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(120)
        .exactOptional(),
      serviceDetails: z.stringbool().default(true).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
