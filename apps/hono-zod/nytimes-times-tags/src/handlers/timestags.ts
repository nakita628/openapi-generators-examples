import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const timestagsHandler = new Hono().get(
  '/timestags',
  sValidator(
    'query',
    z.object({
      query: z.string(),
      filter: z.enum(['Des', 'Geo', 'Org', 'Per']).exactOptional(),
      max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
