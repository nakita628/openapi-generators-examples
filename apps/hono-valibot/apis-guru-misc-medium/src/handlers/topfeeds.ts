import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const topfeedsHandler = new Hono().get(
  '/topfeeds/:tag/:mode',
  sValidator(
    'param',
    v.object({
      tag: v.pipe(v.string(), v.metadata({ examples: ['artificial-intelligence'] })),
      mode: v.pipe(v.string(), v.metadata({ examples: ['new'] })),
    }),
  ),
  sValidator(
    'query',
    v.object({
      after: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '0',
        ),
        v.metadata({ examples: [10], default: 0 }),
      ),
      count: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '25',
        ),
        v.metadata({ examples: [20], default: 25 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
