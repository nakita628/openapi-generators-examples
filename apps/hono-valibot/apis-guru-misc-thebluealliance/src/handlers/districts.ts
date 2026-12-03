import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const districtsHandler = new Hono().get(
  '/districts/:year',
  sValidator(
    'param',
    v.object({
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
