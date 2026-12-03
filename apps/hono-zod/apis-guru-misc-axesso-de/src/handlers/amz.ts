import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const amzHandler = new Hono()
  .get(
    '/amz/amazon-lookup-buy-recommendations',
    sValidator('query', z.object({ url: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/amz/amazon-lookup-product',
    sValidator('query', z.object({ url: z.string(), size: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/amz/amazon-search-by-keyword',
    sValidator(
      'query',
      z.object({
        keyword: z.string(),
        domainCode: z.string(),
        sortBy: z.string().default('relevanceblender').exactOptional(),
        numberOfProducts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/amz/sort-options', (c) => { throw new Error('Not implemented') })
