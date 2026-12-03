import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const termsHandler = new Hono()
  .get(
    '/terms/related',
    sValidator(
      'query',
      v.object({
        terms: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/terms/suggested',
    sValidator(
      'query',
      v.object({
        term: v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(10),
            ),
            '4',
          ),
          v.metadata({ default: 4 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
