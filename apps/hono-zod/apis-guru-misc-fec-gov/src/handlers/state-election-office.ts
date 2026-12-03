import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const stateElectionOfficeHandler = new Hono().get(
  '/state-election-office/',
  sValidator(
    'query',
    z.object({
      sort_null_only: z.stringbool().default(false).exactOptional(),
      sort_nulls_last: z.stringbool().default(false).exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
      state: z.string(),
      sort_hide_null: z.stringbool().default(false).exactOptional(),
      sort: z.string().exactOptional(),
      api_key: z.string().default('DEMO_KEY'),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
