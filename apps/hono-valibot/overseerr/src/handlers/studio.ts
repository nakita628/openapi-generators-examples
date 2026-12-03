import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const studioHandler = new Hono().get(
  '/studio/:studioId',
  sValidator(
    'param',
    v.object({
      studioId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [2] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
