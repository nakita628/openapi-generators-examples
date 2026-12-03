import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const voiceHandler = new Hono().post(
  '/voice',
  sValidator(
    'query',
    v.object({
      to: v.string(),
      text: v.pipe(v.string(), v.maxCodePoints(10000)),
      xml: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', enum: [1, 0] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(0)]),
        ),
      ),
      from: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
