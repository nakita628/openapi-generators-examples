import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const charityHandler = new Hono()
  .get(
    '/charity/campaigns',
    sValidator('query', z.object({ broadcaster_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/charity/donations',
    sValidator(
      'query',
      z.object({
        broadcaster_id: z.string(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
