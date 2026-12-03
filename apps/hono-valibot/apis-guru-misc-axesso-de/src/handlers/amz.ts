import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const amzHandler = new Hono()
  .get(
    '/amz/amazon-lookup-buy-recommendations',
    sValidator('query', v.object({ url: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/amz/amazon-lookup-product',
    sValidator('query', v.object({ url: v.string(), size: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/amz/amazon-search-by-keyword',
    sValidator(
      'query',
      v.object({
        keyword: v.string(),
        domainCode: v.string(),
        sortBy: v.optional(v.string(), 'relevanceblender'),
        numberOfProducts: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/amz/sort-options', (c) => { throw new Error('Not implemented') })
