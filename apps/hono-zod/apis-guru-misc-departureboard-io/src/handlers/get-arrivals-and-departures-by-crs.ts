import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getArrivalsAndDeparturesByCrsHandler = new Hono().get(
  '/getArrivalsAndDeparturesByCRS/:CRS',
  sValidator('param', z.object({ CRS: z.string().length(3) })),
  sValidator(
    'query',
    z.object({
      apiKey: z.string(),
      numServices: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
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
      filterStation: z.string().exactOptional(),
      filterType: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
