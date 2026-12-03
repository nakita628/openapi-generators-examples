import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const talentHandler = new Hono().get(
  '/talent',
  sValidator(
    'query',
    v.partial(
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 2015 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(2015),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
