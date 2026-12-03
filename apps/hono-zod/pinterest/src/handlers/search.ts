import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const searchHandler = new Hono()
  .get(
    '/search/boards',
    sValidator(
      'query',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        query: z.string().exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/partner/pins',
    sValidator(
      'query',
      z.object({
        term: z.string(),
        country_code: z.string(),
        bookmark: z.string().exactOptional(),
        locale: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/pins',
    sValidator(
      'query',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        query: z.string(),
        bookmark: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
