import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const searchHandler = new Hono()
  .get(
    '/search/v1/fields',
    sValidator('query', z.object({ callback: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/v1/organic',
    sValidator(
      'query',
      z.object({
        q: z.string().exactOptional(),
        field: z.string().min(1).max(250).default('identifier').exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(10).max(10000),
          )
          .default(1000)
          .exactOptional(),
        total_only: z.stringbool().default(false).exactOptional(),
        callback: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/v1/scrape',
    sValidator(
      'query',
      z.object({
        q: z.string().exactOptional(),
        field: z.string().min(1).max(250).default('identifier').exactOptional(),
        sort: z.string().min(5).max(250).exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(10).max(10000),
          )
          .default(1000)
          .exactOptional(),
        cursor: z.string().exactOptional(),
        total_only: z.stringbool().default(false).exactOptional(),
        callback: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
