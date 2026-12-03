import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const articlesearchJsonHandler = new Hono().get(
  '/articlesearch.json',
  sValidator(
    'query',
    z.object({
      q: z.string().exactOptional(),
      fq: z.string().exactOptional(),
      begin_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
      sort: z.enum(['newest', 'oldest']).exactOptional(),
      fl: z.string().exactOptional(),
      hl: z.stringbool().default(false).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10),
        )
        .default(0)
        .exactOptional(),
      facet_field: z.string().exactOptional(),
      facet_filter: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
