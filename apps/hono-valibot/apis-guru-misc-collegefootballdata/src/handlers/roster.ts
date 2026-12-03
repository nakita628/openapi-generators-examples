import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const rosterHandler = new Hono().get(
  '/roster',
  sValidator(
    'query',
    v.partial(
      v.object({
        team: v.string(),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 2009 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(2009),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
