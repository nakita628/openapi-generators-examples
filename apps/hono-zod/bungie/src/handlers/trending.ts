import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const trendingHandler = new Hono()
  .get('/Trending/Categories/', (c) => { throw new Error('Not implemented') })
  .get(
    '/Trending/Categories/:categoryId/:pageNumber/',
    sValidator(
      'param',
      z.object({
        categoryId: z.string(),
        pageNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Trending/Details/:trendingEntryType/:identifier/',
    sValidator(
      'param',
      z.object({
        identifier: z.string(),
        trendingEntryType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description: 'The known entity types that you can have returned from Trending.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
