import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const topWriterHandler = new Hono().get(
  '/top_writer/:topic_slug',
  sValidator(
    'param',
    v.object({ topic_slug: v.pipe(v.string(), v.metadata({ examples: ['relationships'] })) }),
  ),
  sValidator(
    'query',
    v.partial(
      v.object({
        count: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [10] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
