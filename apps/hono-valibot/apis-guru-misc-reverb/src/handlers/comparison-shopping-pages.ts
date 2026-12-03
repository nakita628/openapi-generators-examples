import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const comparisonShoppingPagesHandler = new Hono()
  .get('/comparison_shopping_pages', (c) => { throw new Error('Not implemented') })
  .get(
    '/comparison_shopping_pages/find',
    sValidator('query', v.partial(v.object({ id: v.string(), slug: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comparison_shopping_pages/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comparison_shopping_pages/:id/listings',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        condition: v.string(),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '24',
          ),
          v.metadata({ default: 24 }),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comparison_shopping_pages/:id/reviews',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
