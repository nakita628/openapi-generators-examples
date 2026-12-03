import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v1Handler = new Hono().get(
  '/v1/agreements',
  sValidator(
    'query',
    v.object({
      keys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  sValidator(
    'header',
    v.object({
      'x-private-label-id': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'x-market-id': v.optional(v.string(), 'en-US'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
