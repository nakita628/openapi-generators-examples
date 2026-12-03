import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const museumHoursHandler = new Hono().get(
  '/museum-hours',
  sValidator(
    'query',
    z.object({
      startDate: z.iso
        .date()
        .meta({ examples: ['2023-02-23'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(30),
        )
        .default(10)
        .meta({ examples: [15] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
