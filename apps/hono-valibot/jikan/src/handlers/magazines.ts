import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { MagazinesQueryOrderbySchema, SearchQuerySortSchema } from '../components'

export const magazinesHandler = new Hono().get(
  '/magazines',
  sValidator(
    'query',
    v.partial(
      v.object({
        page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        q: v.string(),
        order_by: MagazinesQueryOrderbySchema,
        sort: SearchQuerySortSchema,
        letter: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
