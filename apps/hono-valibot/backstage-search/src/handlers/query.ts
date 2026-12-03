import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { JsonObjectSchema } from '../components'

export const queryHandler = new Hono().get(
  '/query',
  sValidator(
    'query',
    v.object({
      term: v.optional(v.string(), ''),
      filters: v.optional(JsonObjectSchema),
      types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      pageCursor: v.optional(v.string()),
      pageLimit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      unknown: v.optional(v.record(v.string(), v.any())),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
