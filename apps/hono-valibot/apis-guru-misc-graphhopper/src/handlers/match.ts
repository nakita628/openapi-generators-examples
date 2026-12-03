import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const matchHandler = new Hono().post(
  '/match',
  sValidator(
    'query',
    v.partial(
      v.object({
        gps_accuracy: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        vehicle: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
