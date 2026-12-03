import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const recordsHandler = new Hono().get(
  '/records',
  sValidator(
    'query',
    v.partial(
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1869 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1869),
        ),
        team: v.string(),
        conference: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
