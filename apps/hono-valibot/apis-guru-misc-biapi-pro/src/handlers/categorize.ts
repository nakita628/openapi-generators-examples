import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const categorizeHandler = new Hono().post(
  '/categorize',
  sValidator(
    'form',
    v.object({
      type: v.pipe(v.string(), v.description('type of the transaction (default: unknown)')),
      value: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('value of the transaction'),
      ),
      wording: v.pipe(v.string(), v.description('label of the transaction')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
