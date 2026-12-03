import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const typeaheadHandler = new Hono().get(
  '/typeahead',
  sValidator(
    'query',
    v.object({
      q: v.pipe(v.string(), v.metadata({ examples: ['star wars'] })),
      show_podcasts: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
          '0',
        ),
        v.metadata({ examples: [1], default: 0 }),
      ),
      show_genres: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
          '0',
        ),
        v.metadata({ examples: [1], default: 0 }),
      ),
      safe_mode: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
          '0',
        ),
        v.metadata({ examples: [0], default: 0 }),
      ),
    }),
  ),
  sValidator('header', v.object({ 'x-listenapi-key': v.string() })),
  (c) => { throw new Error('Not implemented') },
)
