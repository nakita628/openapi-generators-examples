import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const rootHandler = new Hono().get(
  '/',
  sValidator(
    'query',
    v.object({
      order: v.pipe(
        v.optional(v.picklist(['ascending', 'descending']), 'descending'),
        v.metadata({ examples: ['ascending'] }),
      ),
      page_index: v.pipe(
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
        v.metadata({ examples: [1], default: 0 }),
      ),
      page_size: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '20',
        ),
        v.metadata({ examples: [50], default: 20 }),
      ),
      start_time: v.pipe(
        v.optional(v.string(), '1 week ago'),
        v.metadata({ examples: ['2020-01-01T14:00:00.000Z'] }),
      ),
      end_time: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['2020-01-01T14:00:00.000Z'] })),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
