import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const ratingHandler = new Hono().get(
  '/rating/:productId',
  sValidator('param', v.object({ productId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
  sValidator(
    'header',
    v.object({
      'content-type': v.optional(v.string(), 'application/json'),
      accept: v.optional(v.string(), 'application/json'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
