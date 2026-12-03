import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const ecHandler = new Hono().get(
  '/ec',
  sValidator(
    'query',
    v.object({
      password: v.string(),
      outputFormat: v.optional(v.string()),
      penalty: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      reqId: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
