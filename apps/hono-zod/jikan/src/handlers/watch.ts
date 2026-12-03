import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const watchHandler = new Hono()
  .get('/watch/episodes', (c) => { throw new Error('Not implemented') })
  .get('/watch/episodes/popular', (c) => { throw new Error('Not implemented') })
  .get(
    '/watch/promos',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/watch/promos/popular', (c) => { throw new Error('Not implemented') })
