import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { MagazinesQueryOrderbySchema, SearchQuerySortSchema } from '../components'

export const magazinesHandler = new Hono().get(
  '/magazines',
  sValidator(
    'query',
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      q: z.string().exactOptional(),
      order_by: MagazinesQueryOrderbySchema.exactOptional(),
      sort: SearchQuerySortSchema.exactOptional(),
      letter: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
