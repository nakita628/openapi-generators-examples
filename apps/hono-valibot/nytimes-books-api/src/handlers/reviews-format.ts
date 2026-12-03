import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const reviewsFormatHandler = new Hono().get(
  '/reviews.:format',
  sValidator('param', v.object({ format: v.picklist(['json', 'jsonp']) })),
  sValidator(
    'query',
    v.partial(
      v.object({
        isbn: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        title: v.string(),
        author: v.string(),
        'api-key': v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
