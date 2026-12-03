import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const latestJsonHandler = new Hono().get(
  '/latest.json',
  sValidator(
    'query',
    v.partial(
      v.object({
        order: v.string(),
        ascending: v.string(),
        per_page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  ),
  sValidator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
  (c) => { throw new Error('Not implemented') },
)
