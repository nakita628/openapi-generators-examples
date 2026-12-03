import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const hackathonsHandler = new Hono()
  .get(
    '/hackathons/coming.json',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hackathons/:id.json',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
